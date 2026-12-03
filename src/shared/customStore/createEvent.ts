import { nanoid } from "nanoid";

export type Subscriber<T> = (payload: T) => void;
export type Event<T> = { subscriber: (callback: Subscriber<T>) => void } & Subscriber<T>;

/**Create function-event with own closure - observer
 * @returns {function} function-event with method .subscriber
 */
export function createEvent<T>(): Event<T> {
  const info = { id: nanoid(), subscribers: [] as Array<Subscriber<T>> };

  /** @param payload value for update store state */
  const event = (payload: T): void => {
    /**
     * Each subscriber is callback function from {@linkcode createStore}
     * describing the way of updating this.state of store*/
    for (const subscriber of info.subscribers) {
      /** Run the function with param */
      subscriber(payload);
    }
  };
  /**
   * Добавляет callback в список subscribers.
   * @param {Function} callback callback function вызываемая при срабатывании event.
   */
  event.subscriber = (callback: Subscriber<T>): void => {
    info.subscribers.push(callback);
  };

  return event;
}
