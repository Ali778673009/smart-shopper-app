export interface IProductRes {
    status: any ;
    data: {
        items : IProduct[],
        _links : any;
        _meta : {
            totalCount : number;
            pageCount : number;
            currentPage : number;
            perPage : number;
        };
    };
}

export interface IProduct {
    id: number;
    piece_no: number;
    category_product_id: number;
    title: string;
    text: string;
    categoryProduct: string;
    categorySub: string;
    categoryMain: string;
    price: number;
    discount_price: number;
    discount: string;
    offer: string;
    number_order_max: string;
    image: string;
}