import { Markets } from "./markets.type";

export interface Products {
    id: number;
    slug: string;
    nameBn: string;
    category: string;
    categoryNameBn: string;
    categoryIcon: string;
    unit: string;
    image: string;
    today: string;
    yesterday: string;
    lastWeek: string;
    lastMonth: string;
    change: {
        dir: string,
        pct: number
    }

    markets: [
        Markets
    ]

    error?: string;
}