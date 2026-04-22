export interface ISettingsRes{
    status : any;
    data : ISettings;

}

export interface ISettings{
    site_name: string;
    description: string;
    email: string;
    working_hours: string;
    image: string;
    address: string;
    mobile: string;
    phone: string;
    whatsap: string;
    facebook: string;
    twitter: string;
    instegram: string;
    youtube: string;
    snapchat: string;
    app_url: string;
    shipping_price: number;
    tax: number;
    key_words: string;
}


// {
//     "status": 1,
//     "data": {
//         "site_name": "المتسوق الذكي",
//         "description": "تطبيق لبيع المواد الغذائية",
//         "email": "email@email.com",
//         "working_hours": "من الساعة 9:00 صباحاً وحتى الساعه 12:00 ظهرا - الس",
//         "image": "sss",
//         "address": "شارع",
//         "mobile": "777445631",
//         "phone": "01/156894",
//         "whatsap": "779651654",
//         "facebook": "",
//         "twitter": "",
//         "instegram": "",
//         "youtube": "",
//         "snapchat": "",
//         "app_url": "www.google.com",
//         "shipping_price": 0,
//         "tax": 0,
//         "key_words": "ddd"
//     }
// }