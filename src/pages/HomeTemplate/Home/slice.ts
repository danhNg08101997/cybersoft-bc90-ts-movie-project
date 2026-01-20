import {createSlice, createAsyncThunk} from '@reduxjs/toolkit'
import type {InitState, TMovie, TApiResponse} from "../../../types.ts";
import {api} from "../../../services/api.ts";
import type {AxiosError} from "axios";


const initialState: InitState<Array<TMovie>> = {
    loading: false,
    data: null,
    error: null,
}

export const fetchMovies = createAsyncThunk(
    "home/fetchMovies",
    async (__, {rejectWithValue}) => {
        try{
            const res = await api.get<TApiResponse<TMovie[]>>("QuanLyPhim/LayDanhSachPhim?maNhom=GP01")
            return res.data.content;
        }catch (error){
            return rejectWithValue(error);
        }
})

const homeSlice = createSlice({
    name: 'home',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchMovies.pending,(state)=>{
            state.loading = true;
            state.error = null;
        })
            .addCase(fetchMovies.fulfilled, (state, action)=>{
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(fetchMovies.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as AxiosError<never>
            })
    }
})

export default homeSlice.reducer;