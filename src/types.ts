import {AxiosError} from "axios"

export type InitState<T> = {
    loading: boolean;
    data: T | null;
    error: AxiosError<never> | null;
}

export type TMovie = {
    maPhim: number;
    tenPhim: string;
    biDanh: string;
    trailer: string;
    hinhAnh: string;
    moTa: string;
    maNhom: string;
    ngayKhoiChieu: string;
    danhGia: number;
    hot: boolean;
    dangChieu: boolean;
    sapChieu: boolean;
}

export type TApiResponse<T> = {
    statusCode: number;
    message: string;
    content: T;
}