import { AdminTitle } from "@/admin/components/AdminTitle";
import { Button } from "@/components/ui/button";
import type { Product } from "@/types/product-interface";
import { SaveAll, Upload, X } from "lucide-react";
import { Link } from "react-router";
import { useForm } from "react-hook-form";
import { cn } from "cn";
import { TagView } from "./TagView";
import { SizesView } from "./SizesView";
import { useEffect, useState } from "react";

interface Props {
    title: string;
    subtitle: string;
    product: Product;
    onSubmit: (productLike: Partial<Product> & { files?: File[] }) => Promise<void>;
    isUpdating: boolean;
}

interface FormInputs extends Product {
    files?: File[];
}

export const ProductForm = ({ title, subtitle, product, onSubmit, isUpdating }: Props) => {
    const [dragActive, setDragActive] = useState(false);
    const [files, setFiles] = useState<File[]>([]);

    const { register,
        handleSubmit,
        formState: { errors },
        getValues,
        setValue,
        watch,
    } = useForm<FormInputs>({
        defaultValues: product,
    })

    const currentStock = watch('stock');
    const selectedSizes = watch('sizes');

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        const files = e.dataTransfer.files;
        if (!files) return;
        const currentFiles = getValues('files') || [];
        setValue('files', [...currentFiles, ...Array.from(files)]);
        setFiles([...currentFiles, ...Array.from(files)]);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files) return;
        const currentFiles = getValues('files') || [];
        setValue('files', [...currentFiles, ...Array.from(files)]);
        setFiles([...currentFiles, ...Array.from(files)]);
    };

    useEffect(() => {
        setFiles([]);
    }, [product]);

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="flex justify-between items-center">
                <AdminTitle title={title} subtitle={subtitle} />
                <div className="flex justify-end mb-10 gap-4">
                    <Button variant="outline" type="button">
                        <Link to="/admin/products" className="flex items-center gap-2">
                            <X className="w-4 h-4" />
                            Cancel
                        </Link>
                    </Button>

                    <Button type="submit" onClick={handleSubmit(onSubmit)}
                        disabled={isUpdating}>
                        <SaveAll className="w-4 h-4" />
                        Save changes
                    </Button>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Form */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Basic Information */}
                        <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6">
                            <h2 className="text-xl font-semibold text-slate-800 mb-6">
                                Product information
                            </h2>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Product title
                                    </label>
                                    <input
                                        type="text"
                                        {...register('title', {
                                            required: true,
                                        })}
                                        className={cn("w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200",
                                            { "border-red-500": errors.title })}
                                        placeholder="Título del producto"
                                    />
                                    {
                                        errors.title && (
                                            <p className="text-red-500 text-sm py-1 px-1">You need to enter a title</p>
                                        )
                                    }
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">
                                            Price
                                        </label>
                                        <input
                                            type="number"
                                            {...register("price", {
                                                required: true,
                                                min: 1,
                                            })}
                                            className={cn("w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200",
                                                {
                                                    "border-red-500": errors.price
                                                }
                                            )}
                                            placeholder="Product price"
                                        />
                                        {
                                            errors.price && (
                                                <p className="text-red-500 text-sm">Price is required and it must be positive.</p>
                                            )
                                        }
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">
                                            Stock
                                        </label>
                                        <input
                                            type="number"
                                            {...register("stock", {
                                                required: true,
                                                min: 1,
                                            })}
                                            className={cn("w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200",
                                                {
                                                    "border-red-500": errors.stock
                                                }
                                            )}
                                            placeholder="Stock del producto"
                                        />
                                        {
                                            errors.stock && (
                                                <p className="text-red-500 text-sm">Stock is required and must be positive</p>
                                            )
                                        }
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Slug
                                    </label>
                                    <input
                                        type="text"
                                        className={cn("w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200",
                                            {
                                                "border-red-500": errors.slug
                                            }
                                        )}
                                        placeholder="Slug del producto"
                                        {...register("slug", {
                                            required: true,
                                            validate: (value) => /^[a-z0-9]+(_[a-z0-9]+)*$/.test(value)
                                        })}
                                    />
                                    {
                                        errors.slug && (
                                            <p className="text-red-500 text-sm">Invalid format</p>
                                        )
                                    }
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Gender
                                    </label>
                                    <select
                                        {...register("gender")}
                                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                    >
                                        <option value="men">Hombre</option>
                                        <option value="women">Mujer</option>
                                        <option value="unisex">Unisex</option>
                                        <option value="kids">Niño</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Descripción del producto
                                    </label>
                                    <textarea
                                        {...register("description", {
                                            required: false,
                                            validate: value => /^[a-z0-9]+(\s*\w)*$/.test(value.trim())
                                        })}
                                        rows={5}
                                        className={cn("w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none",
                                            {
                                                "border-red-500": errors.description
                                            }
                                        )}
                                        placeholder="Descripción del producto"
                                    />
                                    {errors.description && (
                                        <p className="text-red-500 text-sm" >Description is required</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Sizes */}
                        <SizesView initialSizes={product.sizes} />

                        {/* Tags */}
                        <TagView watch={watch} setValue={setValue} getValues={getValues} />
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Product Images */}
                        <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6">
                            <h2 className="text-xl font-semibold text-slate-800 mb-6">
                                Product images
                            </h2>

                            {/* Drag & Drop Zone */}
                            <div
                                className={`relative border-2 border-dashed rounded-lg p-6 text-center transition-all duration-200 ${dragActive
                                    ? 'border-blue-400 bg-blue-50'
                                    : 'border-slate-300 hover:border-slate-400'
                                    }`}
                                onDragEnter={handleDrag}
                                onDragLeave={handleDrag}
                                onDragOver={handleDrag}
                                onDrop={handleDrop}
                            >
                                <input
                                    type="file"
                                    multiple
                                    accept="image/*"
                                    className="absolute inset-0  opacity-0 cursor-pointer"
                                    onChange={handleFileChange}
                                />
                                <div className="space-y-4">
                                    <Upload className="mx-auto h-12 w-12 text-slate-400" />
                                    <div>
                                        <p className="text-lg font-medium text-slate-700">
                                            Drag images here
                                        </p>
                                        <p className="text-sm text-slate-500">
                                            or click to search
                                        </p>
                                    </div>
                                    <p className="text-xs text-slate-400">
                                        PNG, JPG, WebP up to 10MB max each.
                                    </p>
                                </div>
                            </div>

                            {/* Current Images */}
                            <div className="mt-6 space-y-3">
                                <h3 className="text-sm font-medium text-slate-700">
                                    Current images
                                </h3>
                                <div className="grid grid-cols-2 gap-3">
                                    {product.images.map((image, index) => (
                                        <div key={index} className="relative group">
                                            <div className="aspect-square bg-slate-100 rounded-lg border border-slate-200 flex items-center justify-center">
                                                <img
                                                    src={image}
                                                    alt="Product"
                                                    className="w-full h-full object-cover rounded-lg"
                                                />
                                            </div>
                                            <button className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                                <X className="h-3 w-3" />
                                            </button>
                                            <p className="mt-1 text-xs text-slate-600 truncate">
                                                {image}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Images to be loaded */}
                            <div className={cn(`mt-6 space-y-3", "hidden: ${files.length === 0}`)}>
                                {files.length > 0 && <h3 className="text-sm font-medium text-slate-700">
                                    Images to upload
                                </h3>}
                                <div className="grid grid-cols-2 gap-3">
                                    {
                                        files.map((file, index) => (
                                            <img
                                                key={index}
                                                src={URL.createObjectURL(file)}
                                                alt="Product"
                                                className="w-full h-full object-cover rounded-lg"
                                            />
                                        ))
                                    }
                                </div>
                            </div>
                        </div>

                        {/* Product Status */}
                        <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6">
                            <h2 className="text-xl font-semibold text-slate-800 mb-6">
                                Estado del producto
                            </h2>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                                    <span className="text-sm font-medium text-slate-700">
                                        Estado
                                    </span>
                                    <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                                        Activo
                                    </span>
                                </div>

                                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                                    <span className="text-sm font-medium text-slate-700">
                                        Stock
                                    </span>
                                    <span
                                        className={`px-2 py-1 text-xs font-medium rounded-full ${currentStock > 5
                                            ? 'bg-green-100 text-green-800'
                                            : currentStock > 0
                                                ? 'bg-yellow-100 text-yellow-800'
                                                : 'bg-red-100 text-red-800'
                                            }`}
                                    >
                                        {currentStock > 5
                                            ? 'With stock'
                                            : currentStock > 0
                                                ? 'Low stock'
                                                : 'Sold out'}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                                    <span className="text-sm font-medium text-slate-700">
                                        Images
                                    </span>
                                    <span className="text-sm text-slate-600">
                                        {product.images.length} images
                                    </span>
                                </div>

                                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                                    <span className="text-sm font-medium text-slate-700">
                                        Available sizes
                                    </span>
                                    <span className="text-sm text-slate-600">
                                        {selectedSizes.length == 0 ? 'None' : selectedSizes.length}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    );
}
