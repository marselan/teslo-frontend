import { getProductByIdAction } from "@/shop/actions/get-product-by-id-action"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { createOrUpdateProductAction } from "../actions/create-update-product-action"
import type { Product } from "@/types/product-interface"

export const useProduct = (id: string) => {
    const queryClient = useQueryClient()

    const query = useQuery({
        queryKey: ['product', { id }],
        queryFn: () => getProductByIdAction(id),
        retry: false,
        staleTime: 1000 * 60 * 5, //5 minutes
    })

    const mutation = useMutation({
        mutationFn: createOrUpdateProductAction,
        onSuccess: (product: Product) => {
            queryClient.invalidateQueries({ queryKey: ['products'] });
            queryClient.invalidateQueries({ queryKey: ['product', { id: product.id }] });
            queryClient.setQueryData(['product', { id: product.id }], product);
        }
    })
    return { ...query, mutation }
}
