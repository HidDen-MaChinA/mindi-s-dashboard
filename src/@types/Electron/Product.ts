export type Product = {
    id: string
    reference: string
    stock: number
    price: number
    type: string
    image: ArrayBuffer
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

export type ProductSaved =  {
    image: string
    id: string
    reference: string
    stock: number
    price: number
    type: string
    colors: ProductColor[]
}
