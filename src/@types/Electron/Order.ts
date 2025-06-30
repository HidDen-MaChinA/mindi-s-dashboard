import { ColorFragment, ProductColor } from './Product';
export type Order = {
    id:string
    price: number
} & CreateOrder

export type CreateOrder = {
    location: string
    name: string
    status: OrderStatus
    products: OrderProduct[]
}
export enum OrderStatus {
    "Prod", "To_deliver", "Delivered", "Canceled"
}
export type OrderProduct = {
    id: string,
    reference: string,
    type: string,
    price: number,
    priceBags: PriceBag[]
}

export type PriceBag = {
    color: ProductColor,
    productNumber: number
}

