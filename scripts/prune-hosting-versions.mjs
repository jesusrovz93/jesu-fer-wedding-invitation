import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const DEFAULT_KEEP_RELEASES = 5;
const DELETABLE_STATUSES = new Set(['FINALIZED', 'ABANDONED']);

const args = new Set(process.argv.slice(2));
const dryRun = args.has('--dry-run');
const keepArg = process.argv.find((argument) => argument.startsWith('--keep='));
const keepReleases = keepArg ? Number.parseInt(keepArg.split('=')[1], 10) : DEFAULT_KEEP_RELEASES;

if (!Number.isInteger(keepReleases) || keepReleases < 1) {
  throw new Error('The keep count must be an integer greater than zero.');
}

const resolveFirebaseToolsModule = (relativePath) => {
  const localPath = path.resolve(process.cwd(), 'node_modules', 'firebase-tools', relativePath);

  if (fs.existsSync(localPath)) {
    return localPath;
  }

  const globalRoot = execFileSync('npm', ['root', '-g'], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();
  const globalPath = path.join(globalRoot, 'firebase-tools', relativePath);

  if (fs.existsSync(globalPath)) {
    return globalPath;
  }

  throw new Error(
    'firebase-tools was not found. Install it globally or add it to this project before pruning Hosting versions.',
  );
};

const readJson = (filePath) => JSON.parse(fs.readFileSync(filePath, 'utf8'));

const resolveConfigHome = () => {
  if (process.env.XDG_CONFIG_HOME) {
    return process.env.XDG_CONFIG_HOME;
  }

  if (process.platform === 'win32') {
    return process.env.APPDATA || path.join(os.homedir(), 'AppData', 'Roaming');
  }

  return path.join(os.homedir(), '.config');
};

const resolveProjectId = () => {
  const firebasercPath = path.resolve(process.cwd(), '.firebaserc');

  if (!fs.existsSync(firebasercPath)) {
    throw new Error('Missing .firebaserc. Unable to resolve the default Firebase project.');
  }

  const firebaserc = readJson(firebasercPath);
  const projectId = firebaserc?.projects?.default;

  if (!projectId) {
    throw new Error('The default Firebase project is not configured in .firebaserc.');
  }

  return projectId;
};

const resolveSiteId = (projectId) => {
  const firebaseConfigPath = path.resolve(process.cwd(), 'firebase.json');

  if (!fs.existsSync(firebaseConfigPath)) {
    throw new Error('Missing firebase.json. Unable to resolve the Hosting site.');
  }

  const firebaseConfig = readJson(firebaseConfigPath);
  const hostingConfig = firebaseConfig.hosting;

  if (Array.isArray(hostingConfig)) {
    const configuredSites = hostingConfig.map((entry) => entry.site).filter(Boolean);

    if (configuredSites.length > 1 && !process.env.FIREBASE_HOSTING_SITE) {
      throw new Error(
        'Multiple Hosting sites are configured. Set FIREBASE_HOSTING_SITE before running the prune script.',
      );
    }

    return process.env.FIREBASE_HOSTING_SITE || configuredSites[0] || projectId;
  }

  return process.env.FIREBASE_HOSTING_SITE || hostingConfig?.site || projectId;
};

const resolveFirebaseToolsSession = () => {
  const configstorePath = path.join(resolveConfigHome(), 'configstore', 'firebase-tools.json');

  if (!fs.existsSync(configstorePath)) {
    throw new Error(
      'firebase-tools credentials were not found. Run `firebase login` before using automatic Hosting pruning.',
    );
  }

  const configstore = readJson(configstorePath);

  if (!configstore.user || !configstore.tokens) {
    throw new Error(
      'firebase-tools credentials are incomplete. Run `firebase login` before using automatic Hosting pruning.',
    );
  }

  return configstore;
};

const listChannelReleases = async (client, siteId, channelId) => {
  let pageToken = '';
  const releases = [];

  do {
    const response = await client.get(`/projects/-/sites/${siteId}/channels/${channelId}/releases`, {
      queryParams: {
        pageSize: 20,
        pageToken,
      },
    });

    releases.push(...(response.body.releases || []));
    pageToken = response.body.nextPageToken || '';
  } while (pageToken);

  return releases;
};

const summarizeVersion = (versionName) => versionName.split('/').pop();

const main = async () => {
  const projectId = resolveProjectId();
  const siteId = resolveSiteId(projectId);
  const firebaseSession = resolveFirebaseToolsSession();

  const { requireAuth } = require(resolveFirebaseToolsModule('lib/requireAuth.js'));
  const hostingApi = require(resolveFirebaseToolsModule('lib/hosting/api.js'));
  const { Client } = require(resolveFirebaseToolsModule('lib/apiv2.js'));
  const { hostingApiOrigin } = require(resolveFirebaseToolsModule('lib/api.js'));

  await requireAuth({
    project: projectId,
    projectId,
    user: firebaseSession.user,
    tokens: firebaseSession.tokens,
  });

  const client = new Client({
    urlPrefix: hostingApiOrigin(),
    apiVersion: 'v1beta1',
    auth: true,
  });

  const [channels, versions] = await Promise.all([
    hostingApi.listChannels('-', siteId),
    hostingApi.listVersions(siteId),
  ]);
  const versionStatusByName = new Map(
    versions
      .filter((version) => version.name)
      .map((version) => [version.name, version.status]),
  );

  const liveReleases = await listChannelReleases(client, siteId, 'live');
  const keepVersionNames = new Set(
    liveReleases
      .map((release) => release.version?.name)
      .filter(Boolean)
      .filter((versionName) => {
        const status = versionStatusByName.get(versionName);
        return status && status !== 'DELETED';
      })
      .slice(0, keepReleases),
  );

  const previewChannels = channels.filter((channel) => !channel.name.endsWith('/channels/live'));

  for (const channel of previewChannels) {
    const channelId = channel.name.split('/').pop();
    const releases = await listChannelReleases(client, siteId, channelId);
    const latestVersionName = releases[0]?.version?.name;

    if (latestVersionName && versionStatusByName.get(latestVersionName) !== 'DELETED') {
      keepVersionNames.add(latestVersionName);
    }
  }

  const deletableVersions = versions
    .filter((version) => version.name)
    .filter((version) => DELETABLE_STATUSES.has(version.status))
    .filter((version) => !keepVersionNames.has(version.name))
    .sort((first, second) => {
      const firstTime = new Date(first.createTime || 0).getTime();
      const secondTime = new Date(second.createTime || 0).getTime();
      return firstTime - secondTime;
    });

  if (!deletableVersions.length) {
    console.log(
      `[hosting:prune] No cleanup needed. Keeping up to ${keepReleases} live versions for site "${siteId}".`,
    );
    return;
  }

  const deletedVersions = [];

  for (const version of deletableVersions) {
    const versionId = summarizeVersion(version.name);

    if (dryRun) {
      deletedVersions.push(version.name);
      continue;
    }

    await client.delete(`/sites/${siteId}/versions/${versionId}`);
    deletedVersions.push(version.name);
  }

  const actionLabel = dryRun ? 'Would delete' : 'Deleted';
  console.log(
    `[hosting:prune] ${actionLabel} ${deletedVersions.length} version(s) for site "${siteId}". Keeping ${keepVersionNames.size} protected version(s).`,
  );
  console.log(
    `[hosting:prune] Protected versions: ${Array.from(keepVersionNames)
      .map(summarizeVersion)
      .join(', ')}`,
  );
};

main().catch((error) => {
  console.error(`[hosting:prune] ${error.message}`);
  process.exit(1);
});
