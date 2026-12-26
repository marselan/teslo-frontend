import type { ProductsResponse } from "@/types/products-response";

const baseURL = import.meta.env.VITE_API_URL;

export const productMapper = (response: ProductsResponse): ProductsResponse => {
    const products = response.products;
    const newProducts = products.map(product => ({
        ...product,
        images: product.images.map(image => (image.startsWith('http') ? image : `${baseURL}/files/product/${image}`))
    }))
    return { ...response, products: newProducts };
}