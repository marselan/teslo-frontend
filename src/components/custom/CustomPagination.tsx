import { ChevronLeft, ChevronRight } from "lucide-react"
import { useSearchParams } from "react-router";
import { Button } from "../ui/button";

interface Props {
    pageCount: number;
}

export const CustomPagination = ({ pageCount }: Props) => {

    const [searchParams, setSearchParams] = useSearchParams();
    const pageValue = searchParams.get('page') ?? '1';
    let page = isNaN(+pageValue) ? 1 : +pageValue;
    console.log({ page })
    const setPage = (newPage: number) => {
        if (newPage < 1 || newPage > pageCount) return;
        searchParams.set('page', newPage.toString());
        setSearchParams(searchParams);
    }

    return (

        <div className="flex items-center justify-center space-x-2">
            <Button variant="outline" size="sm" disabled={page === 1}
                onClick={() => setPage(page - 1)}>
                <ChevronLeft className="h-4 w-4" />
                Previous
            </Button>

            {
                Array.from({ length: pageCount }).map((_, index) => (
                    <Button key={index} variant={page === index + 1 ? 'default' : 'outline'} size="sm"
                        onClick={() => setPage(index + 1)}>
                        {index + 1}
                    </Button>
                ))
            }

            <Button variant="outline" size="sm" disabled={page === pageCount}
                onClick={() => setPage(page + 1)}>
                Next
                <ChevronRight className="h-4 w-4" />
            </Button>
        </div >
    )
}
