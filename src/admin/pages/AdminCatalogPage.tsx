import { TableCaption, TableHeader, TableRow, TableHead, TableBody, TableCell, Table } from "@/components/ui/table"
import { AdminTitle } from "../components/AdminTitle"
import { Link } from "react-router"
import { CustomPagination } from "@/components/custom/CustomPagination"
import { Button } from "@/components/ui/button"
import { PencilIcon, PlusIcon } from "lucide-react"
import { useProducts } from "@/shop/hooks/useProducts"
import { currencyFormatter } from "@/utils/current-formater"


export const AdminCatalogPage = () => {
    const { data, error } = useProducts();

    if (error) return <div>Something went wrong. Please try again later.</div>
    const products = data?.products ?? [];

    return (
        <div>

            <div className="flex justify-between items-center">
                <AdminTitle
                    title="Products"
                    subtitle="Here you can see and manage your products"
                />
                <div className="flex justify-end mb-10 gap-4">
                    <Link to="/admin/product/new">
                        <Button>
                            <PlusIcon />
                            New product
                        </Button>
                    </Link>
                </div>
            </div>




            <Table className="bg-white p-10 shadow-xs border border-gray-200 mb-10">
                <TableCaption>A list of your recent invoices.</TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead>Image</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Stock</TableHead>
                        <TableHead>Sizes</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>


                    {products.map(product => (
                        <TableRow key={product.id}>
                            <TableCell>
                                <img src={product.images[0]}
                                    alt='Product'
                                    className="w-20 h-20 object-cover rounded-md"
                                />
                            </TableCell>
                            <Link to={`/admin/product/${product.id}`}
                                className="hover:text-blue-500">
                                <TableCell className="font-medium">{product.title}</TableCell>
                            </Link>
                            <TableCell>{currencyFormatter(product.price)}</TableCell>
                            <TableCell>{product.gender}</TableCell>
                            <TableCell>{product.stock}</TableCell>
                            <TableCell>{product.sizes.join(', ')}</TableCell>
                            <TableCell className="text-right">
                                <Link to={`/admin/product/${product.id}`}>
                                    <PencilIcon className="w-4 h-4 text-blue-500" />
                                </Link>
                            </TableCell>
                        </TableRow>
                    ))}

                </TableBody>
            </Table>


            <CustomPagination pageCount={data?.pages ?? 1} />

        </div >
    )
}
