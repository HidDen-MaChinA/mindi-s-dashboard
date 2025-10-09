export type CreateProduct = {
    name: string
    reference: string
    stock?: number
    price: number
    product_colors: CreateProductColor[]
}

export type CreateProductColor = {
    name: string
    productColorFragments: CreateProductColorFragment[]
}

export type CreateProductColorFragment = {
    color: string
}