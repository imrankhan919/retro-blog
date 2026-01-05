import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    blogs: [],
    blog: {},
    isLoading: false,
    isSuccess: false,
    isError: false,
    message: ""
}


const blogSlice = createSlice({
    name: 'blog',
    initialState,
    reducers: {}
})


export default blogSlice.reducer