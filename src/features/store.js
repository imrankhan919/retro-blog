import { configureStore } from "@reduxjs/toolkit";
import blog from "./blogs/blogSlice"

const store = configureStore({
    reducer: { blog }
})


export default store