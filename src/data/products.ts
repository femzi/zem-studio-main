export interface ProductT {
    id: string;
    title: string;
    price: number;
    image: string;
    category: string;
}

const products: ProductT[] = [
    {
        id: "skull-cap",
        title: "Urban Knight Skull Cap",
        price: 20000,
        image: "/skull-cap.jpg",
        category: "Headwear",
    },
    {
        id: "classic-polo",
        title: "Urban Knight Classic Polo",
        price: 22000,
        image: "/polo.jpg",
        category: "tops",
    },
    {
        id: "crop-top-tank",
        title: "Urban Knight Crop Tank",
        price: 18000,
        image: "/tank-top3.jpg",
        category: "tops",
    },
    {
        id: "jogger-black",
        title: "Urban Knight Jogger - Black",
        price: 25000,
        image: "/jeans.jpg",
        category: "bottoms",
    },
    {
        id: "jogger-grey",
        title: "Urban Knight Jogger - Grey",
        price: 25000,
        image: "/zemjeans.jpg",
        category: "bottoms",
    },
    {
        id: "jorts-classic",
        title: "Urban Knight Jorts - Distressed",
        price: 21000,
        image: "/jorts-one.jpg",
        category: "bottoms",
    },
    {
        id: "sleeveless-top",
        title: "Urban Knight Sleeveless Top",
        price: 16000,
        image: "/tank-top.jpg",
        category: "tops",
    },
];

export { products };
