import { CreateProduct } from './@types/CreateProduct';


export function useProductClient(){
    return new ProductClient();
}

export class ProductClient {
    public async create(product: CreateProduct){

    }
    public async update(product: CreateProduct){
        
    }
    public async findAll(arg: {page: number} = {page: 1}){
        return []
    }
    public async delete(arg:{productId: string}){

    }
    constructor(){
        
    }
}