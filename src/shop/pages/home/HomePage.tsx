import { CustomPagination } from "@/components/custom/CustomPagination"
import { CustomJumbotron } from "@/shop/components/CustomJumbotron"
import { ProductsGrid } from "@/shop/components/ProductsGrid"
import { useProducts } from "@/shop/hooks/useProducts"

export const HomePage = () => {
    const { data, isLoading, error } = useProducts();
    if (isLoading) {
        return <div>Loading...</div>
    }
    if (error) {
        return <div>Something went wrong. Please try again later.</div>
    }
    return (
        <div>
            <CustomJumbotron title="All products" />
            <ProductsGrid products={data?.products || []} />
            <CustomPagination pageCount={data?.pages || 0} />
        </div>
    )
}
