import type {TMovie} from "../../../types.ts";

type Props = {
    movie: TMovie
}

function Movie(props: Props) {
    const { movie } = props;
    const {tenPhim, hinhAnh} = movie;

    return (
        <div>
            <h1>{tenPhim}</h1>
            <img src={hinhAnh} alt="hinhAnh" />
        </div>
    );
}

export default Movie;