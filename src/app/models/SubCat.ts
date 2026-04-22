export interface ISubCatRes {
    status: any ;
    data: ISubCat[];
}

export interface ISubCat {
    id: number;
    title: string;
    image: string;
    category_main_id?: number;
}