// Local demo stub for @forge/bridge: the frontend only needs view.getContext() to
// resolve a space key so the staleness flow starts.
export const view = {
  getContext: () => Promise.resolve({ space: { key: 'ENG' } }),
};
