export type UdateProduct = {
    id: string
    name: string
    reference: string
    price: number
    stock: number
    product_colors: UpdateProductColor[]
}
    
export type UpdateProductColor = {
    id: number
    name: string
    product_color_fragments: UpdateProductColorFragment[]
}
    
export type UpdateProductColorFragment = {
    color: string
}
