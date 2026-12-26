import tesloApi from "@/api/tesloApi";
import type { Product } from "@/types/product-interface"


export interface FileUploadResponse {
    secureUrl: string;
    fileName: string;
}

const uploadFiles = async (files: File[]) => {
    const uploadPromises = files.map(async file => {
        const formData = new FormData();
        formData.append('file', file);
        const { data } = await tesloApi<FileUploadResponse>({
            url: '/files/product',
            method: 'POST',
            data: formData,
        })
        return data.fileName;
    });

    return await Promise.all(uploadPromises);
}

export const createOrUpdateProductAction = async (productLike: Partial<Product> & { files?: File[] }): Promise<Product> => {
    const { id, user, images = [], files = [], ...data } = productLike;

    const isCreating = id === 'new';
    data.stock = Number(data.stock) || 0;
    data.price = Number(data.price) || 0;

    if (files.length > 0) {
        const uploadedFiles = await uploadFiles(files);
        images.push(...uploadedFiles);
    }

    const imagesToSave = images.map(image => {
        if (image.startsWith('http')) {
            return image.split('/').pop() || '';
        }
        return image;
    });

    console.log(imagesToSave);

    const { data: newData } = await tesloApi<Product>({
        url: isCreating ? '/products' : `products/${id}`,
        method: isCreating ? 'POST' : 'PATCH',
        data: { ...data, images: imagesToSave },
    })
    return {
        ...data as Product,
        id: newData.id,
        user: newData.user,
        images: newData.images.map(image => (image.startsWith('http') ? image : `${import.meta.env.VITE_API_URL}/files/product/${image}`))
    }
}
