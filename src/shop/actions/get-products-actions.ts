import tesloApi from "@/api/tesloApi"
import type { ProductsResponse } from "@/types/products-response";
import { productMapper } from "@/utils/product-mapper";

interface Options {
    offset?: number;
    gender?: string;
    sizes?: string;
    minPrice?: number;
    maxPrice?: number;
    query?: string;
}

export const getProductsAction = async (options: Options) => {
    const { offset, gender, sizes, minPrice, maxPrice, query } = options;

    const { data } = await tesloApi.get<ProductsResponse>('/products', {
        params: {
            limit: 9,
            offset,
            gender,
            sizes,
            minPrice,
            maxPrice,
            q: query,
        }
    });
    return productMapper(data);
}