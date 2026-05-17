import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useStore = create(
  persist(
    (set) => ({
      // Current fact-check state
      claim:   '',
      result:  null,
      loading: false,
      error:   null,

      // History of recent checks (max 6)
      history: [],

      // Actions
      setClaim:   (claim)   => set({ claim }),
      setResult:  (result)  => set({ result }),
      setLoading: (loading) => set({ loading }),
      setError:   (error)   => set({ error }),

      addToHistory: (item) =>
        set((state) => {
          // Jika riwayat sudah mencapai 5, kosongkan dan mulai dari awal dengan item baru ini
          if (state.history.length >= 5) {
            return { history: [item] };
          }
          return { history: [item, ...state.history] };
        }),

      clearResult: () => set({ result: null, error: null, claim: '' }),
    }),
    {
      name: 'ceknarasi-storage', // name of the item in the storage (must be unique)
      partialize: (state) => ({ history: state.history }), // only persist history
    }
  )
);

export default useStore;
