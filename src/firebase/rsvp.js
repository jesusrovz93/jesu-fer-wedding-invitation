import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { getFirebaseServices } from './config.js';

const LOCAL_RSVP_KEY = 'jesu-fer-rsvp-drafts';

const saveLocally = (payload) => {
  const current = JSON.parse(window.localStorage.getItem(LOCAL_RSVP_KEY) || '[]');
  current.push({
    ...payload,
    createdAt: new Date().toISOString(),
  });
  window.localStorage.setItem(LOCAL_RSVP_KEY, JSON.stringify(current));
};

export const saveGuestRsvp = async (payload) => {
  const services = getFirebaseServices();

  if (!services.ready) {
    saveLocally(payload);
    return { mode: 'local' };
  }

  await addDoc(collection(services.db, 'guests'), {
    ...payload,
    createdAt: serverTimestamp(),
  });

  return { mode: 'firestore' };
};
