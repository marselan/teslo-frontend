

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Link } from "react-router"
import { useRef, useState } from "react"
import { registerAction } from "../actions/register-action"
import { toast } from "sonner"
import { CustomFullScreenLoading } from "@/components/custom/CustomFullScreenLoading"
import { AccountCreatedDialog } from "@/components/custom/AccountCreatedDialog"

export function RegisterPage({ className, ...props }: React.ComponentProps<"div">) {

    const emailRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const fullNameRef = useRef<HTMLInputElement>(null);
    const [isPosting, setIsPosting] = useState(false);
    const [userCreated, setUserCreated] = useState(false);
    const handleRegister = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        const fullName = fullNameRef.current?.value || '';
        const email = emailRef.current?.value || '';
        const password = passwordRef.current?.value || '';
        try {
            setIsPosting(true);
            await registerAction(email, password, fullName);
            setIsPosting(false);
            setUserCreated(true);
        } catch (error) {
            console.log({ createError: error })
            setIsPosting(false);
            toast.error("There was an error creating the user.")
        }

    }

    if (isPosting) return <CustomFullScreenLoading />
    if (userCreated) return <AccountCreatedDialog fullName={fullNameRef.current?.value || ''} />

    return (
        <div className={cn("flex flex-col gap-6", className)} {...props}>
            <Card className="overflow-hidden p-0">
                <CardContent className="grid p-0 md:grid-cols-2">
                    <form className="p-6 md:p-8"
                        onSubmit={handleRegister}>
                        <div className="flex flex-col gap-6">
                            <div className="flex flex-col items-center text-center">
                                <h1 className="text-2xl font-bold">Register</h1>
                                <p className="text-balance text-muted-foreground">Create an account</p>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="fullName">Full user name</Label>
                                <Input ref={fullNameRef} id="fullName" type="text" placeholder="Full name" required />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input ref={emailRef} id="email" type="text" placeholder="Email" required />
                            </div>
                            <div className="grid gap-2">
                                <div className="flex items-center">
                                    <Label htmlFor="password">Password</Label>
                                    <a href="#" className="ml-auto text-sm underline-offset-2 hover:underline">
                                        Forgot your password?
                                    </a>
                                </div>
                                <Input ref={passwordRef} id="password" type="password" placeholder="Password" required />
                            </div>
                            <Button type="submit" className="w-full">
                                Register
                            </Button>
                            <div className="text-center text-sm">
                                Already have an account?
                                <Link to="/auth/login" className="ml-1 underline underline-offset-4">
                                    Sign In
                                </Link>
                            </div>
                        </div>
                    </form>
                    <div className="relative hidden bg-muted md:block">
                        <img
                            src="/placeholder.svg"
                            alt="Image"
                            className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
                        />
                    </div>
                </CardContent>
            </Card>
            <div className="text-balance text-center text-xs text-muted-foreground [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-primary">
                By clicking continue, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
            </div>
        </div>
    )
}
