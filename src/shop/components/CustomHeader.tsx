import { Search, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRef } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import { cn } from "cn";
import { CustomLogo } from "@/components/custom/CustomLogo";
import { useAuthStore } from "@/auth/store/auth-store";

const CustomHeader = () => {
    const { user, logout, authStatus, isAdmin } = useAuthStore();
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get('query') || '';

    const inputRef = useRef<HTMLInputElement>(null);

    const handleSearch = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key !== 'Enter') return;
        const query = inputRef.current?.value.trim();

        const newSearchParams = new URLSearchParams();
        if (!query || query.length === 0) {
            searchParams.delete('query');
            setSearchParams(searchParams);
            return
        }
        newSearchParams.set('query', query);
        setSearchParams(newSearchParams);
    }

    const { gender } = useParams();

    return <header className="sticky top-0 z-50 w-full border-b backdrop-blur bg-slate-50">
        <div className="container mx-auto px-4 lg:px-8">
            <div className="flex h-16 items-center justify-between">
                {/* Logo */}
                <CustomLogo />

                {/* Navigation - Desktop */}
                <nav className="hidden md:flex items-center space-x-8">
                    <Link to="/" className={cn(`text-sm font-medium transition-colors hover:text-primary`,
                        !gender ? 'underline underline-offset-4' : ''
                    )}>
                        All
                    </Link>
                    <Link to="/gender/men" className={cn(`text-sm font-medium transition-colors hover:text-primary`,
                        gender === 'men' ? 'underline underline-offset-4' : ''
                    )}>
                        Men
                    </Link>
                    <Link to="/gender/women" className={cn(`text-sm font-medium transition-colors hover:text-primary`,
                        gender === 'women' ? 'underline underline-offset-4' : ''
                    )}>
                        Women
                    </Link>
                    <Link to="/gender/kid" className={cn(`text-sm font-medium transition-colors hover:text-primary`,
                        gender === 'kids' ? 'underline underline-offset-4' : ''
                    )}>
                        Kids
                    </Link>
                </nav>

                {/* Search and Cart */}
                <div className="flex items-center space-x-4">
                    <div className="hidden md:flex items-center space-x-2">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                ref={inputRef}
                                placeholder="Search for products..."
                                className="pl-9 w-64 h-9 bg-white"
                                onKeyDown={handleSearch}
                                defaultValue={query} />
                        </div>
                    </div>

                    <Button variant="ghost" size="icon" className="md:hidden">
                        <Search className="h-5 w-5" />
                    </Button>
                    {
                        !user ? (
                            <Link to="/auth/login">
                                <Button variant="default" size="sm" className="ml-2">Log In</Button>
                            </Link>
                        ) : (

                            <Button onClick={logout} variant="outline" size="sm" className="ml-2">Log Out</Button>

                        )

                    }
                    {authStatus === 'authenticated' && isAdmin() &&
                        <Link to="/admin">
                            <Button variant="ghost" size="sm" className="ml-0">
                                <Settings size={24} />
                                <span>Settings</span>
                            </Button>
                        </Link>
                    }
                </div>
            </div>
        </div>
    </header>;
};
export default CustomHeader;