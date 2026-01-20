import {useDispatch, useSelector} from 'react-redux';
import {fetchMovies} from "./slice.ts";
import {useEffect} from "react";
import type {AppDispatch, RootState} from "../../../store";
import Movie from "./movie.tsx";

export default function Home() {
    const dispatch: AppDispatch = useDispatch();
    const {loading, data} = useSelector((state: RootState) => state.homeReducer);

    useEffect(() => {
        dispatch(fetchMovies())
    }, [dispatch]);

    if(loading) {
        return <div>Loading...</div>
    }

    const renderListMovies = () => {
        return data?.map((movie) => <Movie key={movie.maPhim} movie={movie} />)
    }

    return (
        <div className="container mx-auto grid grid-cols-3 gap-x-px ">
            {renderListMovies()}
        </div>
    );
}