export interface IHelpRes {
    status: any ;
    data: IHelp[];
}

export interface IHelp {
    title: string;
    text: string;
    url: string;
    image: string;
}