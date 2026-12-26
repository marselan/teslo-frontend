import { useQuery } from "@tanstack/react-query"
import { getProductsAction } from "../actions/get-products-actions"
import { useParams, useSearchParams } from "react-router"


export const useProducts = () => {


    const [searchParams] = useSearchParams()
    const limit = 9;
    const page = Number(searchParams.get('page')) || 1;
    const offset = (page - 1) * limit;

    const { gender = '' } = useParams();

    const sizes = searchParams.get('sizes') || '';

    let minPrice: number | undefined = undefined;
    let maxPrice: number | undefined = undefined;
    const priceRange = searchParams.get('price-range') || 'any';
    switch (priceRange) {
        case 'any':
            break;
        case '1':
            minPrice = 0;
            maxPrice = 50;
            break;
        case '2':
            minPrice = 50;
            maxPrice = 100;
            break;
        case '3':
            minPrice = 100;
            maxPrice = 200;
            break;
        case '4':
            minPrice = 200;
            break;
    }

    const query = searchParams.get('query') || '';


    return useQuery({
        queryKey: ['products', { offset, gender, sizes, minPrice, maxPrice, query }],
        queryFn: () => getProductsAction({
            offset,
            gender,
            sizes,
            minPrice,
            maxPrice,
            query,
        }),
        staleTime: 1000 * 60 * 5,
    })
}
