// Helper penyimpanan sisi klien (localStorage) agar mudah diganti API saat integrasi rumah sakit
const KEYS = {
  user: "gerd_user",
  patients: "gerd_patients",
  history: "gerd_history",
};

const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));

export const getUser = () => read(KEYS.user, null);
export const saveUser = (user) => write(KEYS.user, user);
export const clearUser = () => localStorage.removeItem(KEYS.user);

export const getPatients = () => read(KEYS.patients, []);
export const savePatients = (patients) => write(KEYS.patients, patients);

export const getHistory = () => read(KEYS.history, []);
export const saveHistory = (history) => write(KEYS.history, history);
export const addHistory = (entry) => {
  const next = [entry, ...getHistory()];
  saveHistory(next);
  return next;
};
