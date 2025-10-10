import { Product, ProductSaved } from "@electron-types/Product";
import { FileHandler } from "./FileHandler";

export async function loadImage(product: ProductSaved) : Promise<Product>{
    const fileHandler = new FileHandler();
    const image = await fileHandler.loadFile(product.image);
    const toReturn : Product = {...product, image: image}
    return toReturn;
}

export async function loadImageAsBase64(product: ProductSaved) : Promise<ProductSaved> {
    const fileHandler = new FileHandler();
    const image = await fileHandler.loadFile(product.image);
    const base64 = image.toString('base64');
    product.image = base64
    return product;
}
