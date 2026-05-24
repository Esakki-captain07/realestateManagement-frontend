import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user: null,
        token: localStorage.getItem('token') || null,
        isAuthenticated: !!localStorage.getItem('token')
    },
    reducers: {
        setUser: (state, action) => {
            state.user = action.payload.user
            state.token = action.payload.token
            state.isAuthenticated = true
            localStorage.setItem('token', action.payload.token)
            sessionStorage.setItem('token', action.payload.token)
            localStorage.setItem('role', action.payload.user.role)
            sessionStorage.setItem('role', action.payload.user.role)
        },
        userLogout: (state) => {
            state.user = null
            state.token = null
            state.isAuthenticated = false
            localStorage.removeItem('token')
            sessionStorage.removeItem('token')
            localStorage.removeItem('role')
            sessionStorage.removeItem('role')
        }
    },

})

export const { setUser, userLogout } = authSlice.actions

export default authSlice.reducer