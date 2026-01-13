import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


const initialState = {
    blogs: [],
    blog: {},
    edit: { blog: {}, isEdit: false },
    isLoading: false,
    isSuccess: false,
    isError: false,
    message: ""
}


const blogSlice = createSlice({
    name: 'blog',
    initialState,
    reducers: {
        edit: (state, action) => {
            return {
                ...state,
                edit: { blog: action.payload, isEdit: true }
            }
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getBlogs.pending, (state, action) => {
                state.isLoading = true
                state.isSuccess = false
                state.isError = false
            })
            .addCase(getBlogs.fulfilled, (state, action) => {
                state.isLoading = false
                state.isSuccess = true
                state.blogs = action.payload
                state.isError = false
            })
            .addCase(getBlogs.rejected, (state, action) => {
                state.isLoading = false
                state.isSuccess = false
                state.isError = true
                state.message = action.payload
            })
            .addCase(getBlog.pending, (state, action) => {
                state.isLoading = true
                state.isSuccess = false
                state.isError = false
            })
            .addCase(getBlog.fulfilled, (state, action) => {
                state.isLoading = false
                state.isSuccess = true
                state.blog = action.payload
                state.isError = false
            })
            .addCase(getBlog.rejected, (state, action) => {
                state.isLoading = false
                state.isSuccess = false
                state.isError = true
                state.message = action.payload
            })
    }
})


export default blogSlice.reducer
export const { edit } = blogSlice.actions


// FETCH BLOGS

export const getBlogs = createAsyncThunk("FETCHING_BLOGS", async () => {

    const response = await axios.get('/api/blogs')
    return response.data

})

// FETCH BLOG

export const getBlog = createAsyncThunk("FETCHING_BLOG", async (id) => {

    const response = await axios.get('/api/blogs/' + id)
    return response.data

})
