import { configureStore } from "@reduxjs/toolkit";
import projectReducer from "./projectSlice.js";

import {
    loadState,
    saveState
} from "../utils/localStorage.js";

const store = configureStore({
    reducer: {
        projects: projectReducer
    },

    preloadedState: loadState()
});

store.subscribe(() => {
    saveState(store.getState());
});

export default store;