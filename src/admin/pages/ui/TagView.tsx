import type { Product } from "@/types/product-interface";
import { Tag, X } from "lucide-react";
import { useRef } from "react";
import type { UseFormGetValues, UseFormSetValue, UseFormWatch } from "react-hook-form";

interface Props {
    watch: UseFormWatch<Product>
    setValue: UseFormSetValue<Product>;
    getValues: UseFormGetValues<Product>;
}

export const TagView = ({ watch, setValue, getValues }: Props) => {
    const tagRef = useRef<HTMLInputElement>(null);
    const tags = watch('tags');

    const addTag = () => {
        const newTag = tagRef.current?.value || '';
        if (newTag.trim() && !tags.includes(newTag.trim())) {
            setValue('tags', [...tags, newTag])
            if (tagRef.current) tagRef.current.value = ''
        }
    };

    const removeTag = (tagToRemove: string) => {
        setValue('tags', [...getValues('tags').filter(tag => tag !== tagToRemove)])
    };

    return (
        <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-800 mb-6">
                Tags
            </h2>

            <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                        <span
                            key={tag}
                            className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 border border-green-200"
                        >
                            <Tag className="h-3 w-3 mr-1" />
                            {tag}
                            <button
                                onClick={() => removeTag(tag)}
                                className="ml-2 text-green-600 hover:text-green-800 transition-colors duration-200"
                            >
                                <X className="h-3 w-3" />
                            </button>
                        </span>
                    ))}
                </div>

                <div className="flex gap-2">
                    <input
                        type="text"
                        ref={tagRef}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                e.preventDefault();
                                addTag();
                            }
                        }
                        }
                        placeholder="Add new tag..."
                        className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    />
                </div>
            </div>
        </div>
    )
}
