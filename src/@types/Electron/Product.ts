export type Product = {
    id: string
    reference: string
    stock: number
    description: string
    price: number
    type: string
    colors: ProductColor[]
}

export type ProductColor = {
    id:number
    name: string
    colorFragments: ColorFragment[]
}

export type ColorFragment = {
    id: number
    color: string
}