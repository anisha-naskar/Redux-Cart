const STORAGE_KEY = "icecart-state";

export const persistenceMiddleware =
  (store) => (next) => (action) => {

    const result = next(action);

    const state = store.getState();

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        cart: state.cart,
        orders: state.orders,
        preferences: state.preferences
      })
    );

    return result;
  };

export function loadPersistedState() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY)
    );

    if (!saved) return undefined;

    return {
      cart: saved.cart,
      orders: saved.orders,
      preferences: saved.preferences
    };

  } catch {
    return undefined;
  }
}