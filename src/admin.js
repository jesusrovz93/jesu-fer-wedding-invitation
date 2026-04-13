import './style.css';
import './admin.css';
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  getDocs,
  orderBy,
  query,
} from 'firebase/firestore';
import { getFirebaseServices } from './firebase/config.js';

const services = getFirebaseServices();

const refs = {
  authStatus: document.querySelector('#auth-status'),
  loginButton: document.querySelector('#login-button'),
  logoutButton: document.querySelector('#logout-button'),
  refreshButton: document.querySelector('#refresh-button'),
  exportButton: document.querySelector('#export-button'),
  summaryText: document.querySelector('#summary-text'),
  tableStatus: document.querySelector('#table-status'),
  tbody: document.querySelector('#guests-tbody'),
  metricTotal: document.querySelector('#metric-total'),
  metricYes: document.querySelector('#metric-yes'),
  metricNo: document.querySelector('#metric-no'),
};

const csvHeaders = [
  'Nombre',
  'Asistencia',
  'Plato',
  'Bebida',
  'Notas',
  'Fecha',
];

let currentGuests = [];

const formatTimestamp = (value) => {
  if (!value) {
    return 'Sin fecha';
  }

  if (typeof value.toDate === 'function') {
    return value
      .toDate()
      .toLocaleString('es-CO', { dateStyle: 'short', timeStyle: 'short' });
  }

  if (typeof value === 'string') {
    return new Date(value).toLocaleString('es-CO', {
      dateStyle: 'short',
      timeStyle: 'short',
    });
  }

  return 'Sin fecha';
};

const normalizeGuest = (doc) => {
  const data = doc.data();

  return {
    id: doc.id,
    name: data.name || '',
    attending: Boolean(data.attending),
    food: data.food || '',
    drink: data.drink || '',
    notes: data.notes || '',
    createdAt: formatTimestamp(data.createdAt),
  };
};

const setText = (element, text) => {
  if (element) {
    element.textContent = text;
  }
};

const setButtonVisibility = (loggedIn) => {
  refs.loginButton.hidden = loggedIn;
  refs.logoutButton.hidden = !loggedIn;
  refs.refreshButton.hidden = !loggedIn;
  refs.exportButton.hidden = !loggedIn || currentGuests.length === 0;
};

const renderMetrics = (guests) => {
  const attendingCount = guests.filter((guest) => guest.attending).length;
  const missingCount = guests.length - attendingCount;

  setText(refs.metricTotal, String(guests.length));
  setText(refs.metricYes, String(attendingCount));
  setText(refs.metricNo, String(missingCount));
  setText(
    refs.summaryText,
    guests.length
      ? `Se registran ${guests.length} respuestas en total para el evento.`
      : 'Todavia no se registran respuestas en Firestore.',
  );
};

const renderGuests = (guests) => {
  if (!refs.tbody) {
    return;
  }

  refs.tbody.replaceChildren();

  if (!guests.length) {
    const row = document.createElement('tr');
    const cell = document.createElement('td');
    cell.colSpan = 6;
    cell.className = 'admin-table__empty';
    cell.textContent = 'Todavia no hay respuestas guardadas.';
    row.append(cell);
    refs.tbody.append(row);
    return;
  }

  const fragment = document.createDocumentFragment();

  guests.forEach((guest) => {
    const row = document.createElement('tr');
    const values = [
      guest.name,
      guest.attending ? 'Si' : 'No',
      guest.food || 'No aplica',
      guest.drink || 'No aplica',
      guest.notes || 'Sin notas',
      guest.createdAt,
    ];

    values.forEach((value) => {
      const cell = document.createElement('td');
      cell.textContent = value;
      row.append(cell);
    });

    fragment.append(row);
  });

  refs.tbody.append(fragment);
};

const toCsvValue = (value) => `"${String(value || '').replaceAll('"', '""')}"`;

const downloadCsv = () => {
  const rows = [
    csvHeaders.join(','),
    ...currentGuests.map((guest) =>
      [
        guest.name,
        guest.attending ? 'Si' : 'No',
        guest.food || 'No aplica',
        guest.drink || 'No aplica',
        guest.notes || '',
        guest.createdAt,
      ]
        .map(toCsvValue)
        .join(','),
    ),
  ];

  const blob = new Blob([`\uFEFF${rows.join('\n')}`], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');

  anchor.href = url;
  anchor.download = 'jesu-fer-rsvp.csv';
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
};

const loadGuests = async () => {
  if (!services.ready || !services.db) {
    throw new Error('missing-config');
  }

  setText(refs.tableStatus, 'Consultando respuestas en Firestore...');

  const guestQuery = query(collection(services.db, 'guests'), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(guestQuery);

  currentGuests = snapshot.docs.map(normalizeGuest);
  renderGuests(currentGuests);
  renderMetrics(currentGuests);
  setText(
    refs.tableStatus,
    currentGuests.length
      ? 'Las respuestas estan actualizadas y listas para exportar.'
      : 'No hay respuestas registradas en este momento.',
  );
  setButtonVisibility(true);
};

const showMissingConfig = () => {
  setText(
    refs.authStatus,
    'Faltan las variables de Firebase en este entorno. Configura el .env para habilitar el panel.',
  );
  refs.loginButton.disabled = true;
  refs.refreshButton.disabled = true;
  refs.exportButton.disabled = true;
};

const provider = services.ready ? new GoogleAuthProvider() : null;

if (!services.ready || !services.auth || !services.db) {
  showMissingConfig();
} else {
  refs.loginButton.addEventListener('click', async () => {
    try {
      await signInWithPopup(services.auth, provider);
    } catch (error) {
      setText(
        refs.authStatus,
        'No fue posible iniciar sesion. Verifica que Google Auth este habilitado en Firebase.',
      );
    }
  });

  refs.logoutButton.addEventListener('click', async () => {
    await signOut(services.auth);
  });

  refs.refreshButton.addEventListener('click', async () => {
    try {
      await loadGuests();
    } catch (error) {
      setText(
        refs.tableStatus,
        'No pudimos actualizar las respuestas. Revisa permisos o conectividad.',
      );
    }
  });

  refs.exportButton.addEventListener('click', downloadCsv);

  onAuthStateChanged(services.auth, async (user) => {
    if (!user) {
      currentGuests = [];
      renderGuests(currentGuests);
      renderMetrics(currentGuests);
      setButtonVisibility(false);
      setText(refs.authStatus, 'Inicia sesion con el correo autorizado para consultar las respuestas.');
      setText(refs.tableStatus, 'Inicia sesion para consultar la base de invitados.');
      return;
    }

    setText(refs.authStatus, `Sesion activa como ${user.email}.`);

    try {
      await loadGuests();
    } catch (error) {
      setText(
        refs.tableStatus,
        'Tu cuenta inicio sesion, pero Firestore rechazo la lectura. Revisa las reglas o el correo autorizado.',
      );
    }
  });
}
