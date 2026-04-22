export interface IBannerRes{
    status: any ; 
    data: IBanner[];
}

export interface IBanner{
    title: string;
    text: string;
    url: string;
    image: string;
}