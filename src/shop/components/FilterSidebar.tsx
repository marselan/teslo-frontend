import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useSearchParams } from "react-router";

export const FilterSidebar = () => {

    const sizes = [
        { id: "xs", label: "XS" },
        { id: "s", label: "S" },
        { id: "m", label: "M" },
        { id: "l", label: "L" },
        { id: "xl", label: "XL" },
        { id: "xxl", label: "XXL" },
    ];

    const prices = [
        { id: "any", label: "Any price" },
        { id: "1", label: "$0 - $50" },
        { id: "2", label: "$50 - $100" },
        { id: "3", label: "$100 - $200" },
        { id: "4", label: "$200+" },
    ];

    const [searchParams, setSearchParams] = useSearchParams();
    const currentSizes = searchParams.get('sizes')?.split(',').filter(Boolean) || []; //xs,l,m

    const handleSizeChanged = (size: string) => {
        const newSizes = currentSizes.includes(size) ? currentSizes.filter(s => s !== size) : [...currentSizes, size];
        searchParams.set('sizes', newSizes.join(','));
        searchParams.set('page', '1');
        setSearchParams(searchParams);
    }

    const handlePriceRangeChanged = (range: string) => {
        searchParams.set("price-range", range);
        searchParams.set('page', '1');
        setSearchParams(searchParams);
    }

    const currentPriceRange = searchParams.get('price-range') || 'any';

    return (
        <div className="w-64 space-y-6">
            <div>
                <h3 className="font-semibold text-lg mb-4">Filtros</h3>
            </div>

            {/* Sizes */}
            <div className="space-y-4">
                <h4 className="font-medium">Sizes</h4>
                <div className="grid grid-cols-3 gap-2">
                    {sizes.map((size) => (
                        <Button
                            key={size.id}
                            variant={currentSizes.includes(size.id) ? "default" : "outline"}
                            size="sm"
                            className="h-8"
                            onClick={() => handleSizeChanged(size.id)}
                        >
                            {size.label}
                        </Button>
                    ))}
                </div>
            </div >

            <Separator />

            {/* Price Range */}
            <div className="space-y-4">
                <h4 className="font-medium">Price</h4>
                <RadioGroup defaultValue={currentPriceRange} className="space-y-3">

                    {
                        prices.map(price =>
                            <div className="flex items-center space-x-2" onClick={() => handlePriceRangeChanged(price.id)}>
                                <RadioGroupItem
                                    key={price.id}
                                    value={price.id}
                                    id={price.id}
                                />
                                <Label htmlFor={price.id} className="text-sm cursor-pointer">{price.label}</Label>
                            </div>
                        )
                    }
                </RadioGroup>
            </div>
        </div >
    );
};
