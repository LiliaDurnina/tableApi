import { createStore } from "../../../shared/customStore";
import { changeNameEvent } from "./changeNameEvent";

export const nameStore = createStore("");
nameStore.on(changeNameEvent, (state, payload) => payload);
