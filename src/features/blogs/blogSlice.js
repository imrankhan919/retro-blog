import { createSlice } from "@reduxjs/toolkit";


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
    extraReducers: () => { }
})


export default blogSlice.reducer
export const { edit } = blogSlice.actions