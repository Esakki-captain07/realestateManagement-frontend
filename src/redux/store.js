import { configureStore } from "@reduxjs/toolkit";
import propertiesSlice from './slices/propertySlice.js'
import authSlice from './slices/authSlice.js'
export const store = configureStore({
    reducer: {
        properties: propertiesSlice,
        auth: authSlice
    }
})