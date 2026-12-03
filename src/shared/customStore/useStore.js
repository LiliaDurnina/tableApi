import { useEffect, useState } from "react";

/** Acces to store.state and adding listener
 * @param store - the name of store init with createStore
 * @returns actual store.state
 */
export const useStore = (store) => {
  /**local state for trigger component rerenders caused by updates in store */
  const [, setUpdate] = useState(true);
  /** useEffect subscribe component to updates in store
   * adding setter-function to store.listeners*/
  useEffect(() => {
    store.listeners.push(setUpdate);
  }, [store]);

  return store.state;
};
