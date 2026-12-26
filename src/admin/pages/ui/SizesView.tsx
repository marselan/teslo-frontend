import type { Size } from "@/types/product-interface";
import { X } from "lucide-react";
import { useState } from "react";


interface Props {
    initialSizes: Size[];
}

const availableSizes: Size[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export const SizesView = ({ initialSizes }: Props) => {


    const [selectedSizes, setselectedSizes] = useState<Size[]>(initialSizes);

    const addSize = (size: Size) => {
        setselectedSizes([...selectedSizes, size])
    };

    const removeSize = (sizeToRemove: Size) => {
        setselectedSizes(selectedSizes.filter(size => size !== sizeToRemove))
    };

    return (
        <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-800 mb-6">
                Available sizes
            </h2>

            <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                    {selectedSizes.map((size) => (
                        <span
                            key={size}
                            className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 border border-blue-200"
                        >
                            {size}
                            <button
                                onClick={() => removeSize(size)}
                                className="ml-2 text-blue-600 hover:text-blue-800 transition-colors duration-200"
                            >
                                <X className="h-3 w-3" />
                            </button>
                        </span>
                    ))}
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200">
                    <span className="text-sm text-slate-600 mr-2">
                        Add size:
                    </span>
                    {availableSizes.map((size) => (
                        <button
                            key={size}
                            type="button"
                            onClick={() => addSize(size)}
                            disabled={selectedSizes.includes(size)}
                            className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-200 ${selectedSizes.includes(size)
                                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                : 'bg-slate-200 text-slate-700 hover:bg-slate-300 cursor-pointer'
                                }`}
                        >
                            {size}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    )
}
