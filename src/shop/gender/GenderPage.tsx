import { CustomPagination } from "@/components/custom/CustomPagination"
import { CustomJumbotron } from "../components/CustomJumbotron"
import { ProductsGrid } from "../components/ProductsGrid"
import { useParams } from "react-router"
import { useProducts } from "../hooks/useProducts"


export const GenderPage = () => {
    let { gender } = useParams();
    if (!gender || !(['kid', 'men', 'women', 'unisex'].includes(gender))) {
        gender = 'men';
    }

    const { data } = useProducts()

    function title(gender: string) {
        return gender.charAt(0).toUpperCase() + gender.slice(1);
    }

    return (
        <>
            <CustomJumbotron title={title(gender)} />
            <ProductsGrid products={data?.products || []} />
            <CustomPagination pageCount={data?.pages || 1} />
        </>
    )
}
