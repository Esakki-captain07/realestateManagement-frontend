import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../service/api.js";

export const fetchProperties = createAsyncThunk(
    'products/fetchProperties',
    async (payload, { rejectWithValue }) => {
        try {
            const res = await api.post('/properties/get_all_properties', payload)
            console.log("get all properties", res)
            return res.data

        } catch (error) {
            console.log(error)
            return rejectWithValue(error.response?.data || error.message)
        }
    }
)


export const createProperties = createAsyncThunk(
    'products/createProperties',
    async (data, { rejectWithValue }) => {
        try {
            const res = await api.post('/properties/create_property', data)
            console.log(res)
            return res.data

        } catch (error) {
            console.log(error)
            return rejectWithValue(error.response?.data || error.message)

        }
    }
)

export const viewProperty = createAsyncThunk(
    "properties/viewProperty",
    async (id, { rejectWithValue }) => {
        try {
            const res = await api.get(`/properties/view_properties/${id}`)
            return res.data
        } catch (error) {
            return rejectWithValue(error.response?.data)
        }
    }
)

export const updateProperty = createAsyncThunk(
    "properties/updateProperty",
    async ({ id, data }, { rejectWithValue }) => {
        try {
            const res = await api.put(`/properties/update_property/${id}`, data)
            return res.data
        } catch (error) {
            return rejectWithValue(error.response?.data)
        }
    }
)

export const fetchMyListings = createAsyncThunk(

    "properties/fetchMyListings",

    async (params, { rejectWithValue }) => {

        try {

            const query =
                new URLSearchParams(params)
                    .toString()

            const res = await api.get(

                `/properties/my_listings?${query}`

            )

            return res.data

        } catch (error) {

            return rejectWithValue(

                error.response?.data
            )
        }
    }
)

export const deleteProperty = createAsyncThunk(

    "properties/deleteProperty",

    async (id, { rejectWithValue }) => {

        try {

            const res = await api.delete(

                `/properties/delete_property/${id}`

            )

            return {
                id,
                ...res.data
            }

        } catch (error) {

            return rejectWithValue(
                error.response?.data
            )
        }
    }
)



const propertiesSlice = createSlice({
    name: "properties",
    initialState: {
        items: [],
        loading: false,
        error: null,
        pagination: null,
        createLoading: false,
        createSuccess: false,
        createError: null,
        selectedProperty: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchProperties.pending, (state) => {
                state.loading = true
            })
            .addCase(fetchProperties.fulfilled, (state, action) => {
                state.loading = false
                state.items = action.payload.properties
                state.pagination = {
                    total: action.payload.totalProperties,
                    page: action.payload.currentPage,
                    totalPages: action.payload.totalPages,
                }
            })
            .addCase(fetchProperties.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload.properties

            })

            .addCase(createProperties.pending, (state) => {
                state.createLoading = true
                state.createSuccess = false
                state.createError = null
            })
            .addCase(createProperties.fulfilled, (state, action) => {
                state.createLoading = false
                state.createSuccess = true

            })
            .addCase(createProperties.rejected, (state, action) => {
                state.createLoading = false
                state.createError = action.payload

            })
            .addCase(fetchMyListings.pending, (state) => {
                state.loading = true
            })
            .addCase(fetchMyListings.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })
            .addCase(fetchMyListings.fulfilled, (state, action) => {
                state.loading = false
                state.items = action.payload.properties
                state.pagination = action.payload.pagination
            })
            .addCase(viewProperty.fulfilled, (state, action) => {
                state.selectedProperty = action.payload.property
            })
            .addCase(updateProperty.fulfilled, (state, action) => {
                state.selectedProperty = action.payload.property
            })

            .addCase(deleteProperty.fulfilled,
                (state, action) => {

                    state.items =
                        state.items.filter(

                            p => p._id !== action.payload.id
                        )
                })
    }
})

export default propertiesSlice.reducer