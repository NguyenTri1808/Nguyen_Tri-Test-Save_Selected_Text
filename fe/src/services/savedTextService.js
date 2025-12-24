const API_BASE = "http://localhost:3000";

export const savedTextService = {
  list: async () => {
    const r = await fetch(`${API_BASE}/saved-texts`);
    return r.json();
  },
};
