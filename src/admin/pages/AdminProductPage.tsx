import { Navigate, useNavigate, useParams } from 'react-router';
import { useProduct } from '../hooks/useProduct';
import { CustomFullScreenLoading } from '@/components/custom/CustomFullScreenLoading';
import { ProductForm } from './ui/ProductForm';
import type { Product } from '@/types/product-interface';
import { toast } from 'sonner';

export const AdminProductPage = () => {
    const { id } = useParams();
    const { isLoading, isError, data: product, mutation } = useProduct(id ?? '')
    const navigate = useNavigate();

    const title = id === 'new' ? 'New product' : 'Edit product';
    const subtitle =
        id === 'new'
            ? 'You can add a new product here.'
            : 'You can edit a new product here.';

    const handleSubmit = async (productLike: Partial<Product> & { files?: File[] }) => {
        await mutation.mutateAsync(productLike, {
            onSuccess: (data) => {
                toast.success('Product updated.', {
                    position: 'top-right'
                })
                console.log('PRODUCT UPDATED')
                navigate(`/admin/product/${data.id}`);
            },
            onError: (error) => {
                toast.error("Couldn't update the product.");
                console.log('ERROR')
            }
        })
    };

    if (isError) return <Navigate to='/admin/catalog' />
    if (isLoading) return <CustomFullScreenLoading />
    if (!product) return <Navigate to='/admin/catalog' />

    return <ProductForm title={title} subtitle={subtitle} product={product} onSubmit={handleSubmit} isUpdating={mutation.isPending} />
};