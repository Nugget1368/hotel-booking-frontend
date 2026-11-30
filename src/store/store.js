import {configureStore, createListenerMiddleware} from "@reduxjs/toolkit";
import hotelReducer from './hotelSlice.js';
import reservationReducer from './reservationSlice.js';
import guestReducer, {loginGuest, logoutGuest} from './guestSlice.js';
import {MySessionStorage} from "../application/localStorage.js";

const sessionListener = createListenerMiddleware();

sessionListener.startListening({
    actionCreator: loginGuest.fulfilled,
    effect: (action) => {
        console.log("Login response:", action.payload.rows);
        console.log("Token:", action.payload.rows.token);
        MySessionStorage.saveUserInfo(action.payload.rows);
        MySessionStorage.setUserToken(action.payload.rows.token.trim());
    }
});

sessionListener.startListening({
    actionCreator: logoutGuest,
    effect: () => {
        MySessionStorage.removeUser();
    }
});

export const store = configureStore({
    reducer: {
        hotels: hotelReducer,
        reservations: reservationReducer,
        guests: guestReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().prepend(sessionListener.middleware),
})