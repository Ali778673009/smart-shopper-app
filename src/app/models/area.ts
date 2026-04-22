export interface IAreaRes {
    status: any ;
    data: IArea[];
}

export interface IArea {
    id ?: number;
    title: string;
    lat: number;
    lng: number;
    mobile? : string;
}