export const analyticsMiddleware = (store) =>
  (next) => (action) => {

    console.log("Dispatched Action:", action.type);

    const previousState = store.getState();

    console.log("Previous State:", previousState);

    const result = next(action);

    const nextState = store.getState();

    console.log("Updated State:", nextState);

    return result;
  };