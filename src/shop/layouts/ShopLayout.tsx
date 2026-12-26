import CustomHeader from "../components/CustomHeader"
import { CustomFooter } from "../components/CustomFooter"
import { Outlet } from "react-router"


export const ShopLayout = () => {
    return (
        <div className="min-h-screen bg-background">
            <CustomHeader />
            < Outlet />
            <CustomFooter />
        </div >

    )
}
