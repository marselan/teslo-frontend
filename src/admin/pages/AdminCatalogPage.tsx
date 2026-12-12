import { TableCaption, TableHeader, TableRow, TableHead, TableBody, TableCell, Table } from "@/components/ui/table"
import { AdminTitle } from "../components/AdminTitle"
import { Link } from "react-router"
import { CustomPagination } from "@/components/custom/CustomPagination"
import { Button } from "@/components/ui/button"
import { PlusIcon } from "lucide-react"


export const AdminCatalogPage = () => {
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
                    <TableRow>
                        <TableCell>
                            <img src='https://placehold.co/250x250'
                                alt='Product'
                                className="w-20 h-20 object-cover rounded-md"
                            />
                        </TableCell>
                        <TableCell className="font-medium">Product 1</TableCell>
                        <TableCell>$250</TableCell>
                        <TableCell>Category 1</TableCell>
                        <TableCell>56</TableCell>
                        <TableCell>S,M,XL</TableCell>
                        <TableCell className="text-right">
                            <Link to={`/admin/product/t-shirt-teslo`}>Edit</Link>
                        </TableCell>
                    </TableRow>
                </TableBody>
            </Table>


            <CustomPagination pageCount={10} />

        </div >
    )
}
