import { nanoid } from "nanoid";

/**Create function-event with own closure - observer
 * @returns {function} function-event with method .subscriber
 */
export function createEvent() {
  const info = { id: nanoid(), subscribers: [] };

  /** @param payload value for update store state */
  const event = (payload) => {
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
  event.subscriber = (callback) => {
    info.subscribers.push(callback);
  };

  return event;
}
