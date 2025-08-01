import create from 'zustand';

export const useAppStore = create(set => ({
  domain: 'software_developer',
  queryHistory: [],
  addQuery: (q) => set(state => ({ queryHistory: [q, ...state.queryHistory.slice(0, 19)] })),
  offline: true,
  setOffline: (v) => set({ offline: v }),
}));
