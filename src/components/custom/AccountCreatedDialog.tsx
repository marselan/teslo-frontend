import { InfoIcon } from "lucide-react"
import { Alert, AlertAction, AlertDescription, AlertTitle } from "../ui/alert"
import { Button } from "../ui/button";
import { useNavigate } from "react-router";

interface Props {
    fullName: string;
}

export const AccountCreatedDialog = ({ fullName = '' }: Props) => {
    const navigate = useNavigate();
    const handleLogin = () => {
        navigate("/auth/login")
    }
    return (
        <Alert>
            <InfoIcon />
            <AlertTitle>Account created</AlertTitle>
            <AlertDescription>
                {`Welcome ${fullName}! Your account was created successfully.`}
            </AlertDescription>
            <AlertAction>
                <Button size="xs" variant="default"
                    onClick={handleLogin}>
                    Go to login
                </Button>
            </AlertAction>
        </Alert >
    )
}
