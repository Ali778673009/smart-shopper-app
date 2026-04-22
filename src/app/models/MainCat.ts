export interface IMainCatRes {
    status: any ;
    data: IMainCat[];
}

export interface IMainCat {
    id: number;
    title: string;
    image: string;
}