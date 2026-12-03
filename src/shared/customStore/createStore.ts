import { nanoid } from "nanoid";
import type { Event } from "./createEvent";

export type callbackUpdater<T> = (state: T, payload: T) => T;

export type StoreStracture<T> = {
  id: string;
  state: T;
  listeners: Array<React.Dispatch<React.SetStateAction<boolean>>>;
  on: (funcEvent: Event<T>, callback: callbackUpdater<T>) => void;
};
/**
 *  Creates store object with initial state
 * @param initialState is any type
 * @returns {object} the store object {id, initialState, listeners, on}
 */
export const createStore = <T>(initialState: T): StoreStracture<T> => {
  return {
    /**geretated identifier for store */
    id: nanoid(),
    /**current state of the store */
    state: initialState,
    /** array of listener functions subscribed to store updates */
    listeners: [],

    /**
     * Subsribe store to event
     *@param funcEvent is function-event
     *@param callback is function-callback - update the store state*/

    on: function (funcEvent: Event<T>, callback: callbackUpdater<T>): void {
      /**TEST: adding callback to subscribers in funcEvent */
      funcEvent.subscriber(() => console.log("hi form", this.id));
      /** Добавляем в funcEvent callback function - обработчик события   */
      funcEvent.subscriber(
        (
          /**@param payload is значение, которое мы меняем */
          payload,
        ) => {
          /**
           * @param listener -  setter-function из useState в useStore {@linkcode useStore}
           * позволяет уведомить useStore об обновлении состояния
           * меняем boolean значение в setter-function  на противоположное
           * следовательно меняется значение состояния в useStore
           * а значит происходит ререндер компонентов, в которых используется useStore (кот. подписаны на store)
           */
          for (const listener of this.listeners) {
            listener((prev) => !prev);
          }
          /** текущее значение store.state - результат вызова переданной callback функции */
          this.state = callback(this.state, payload);
        },
      );
    },
  };
};
