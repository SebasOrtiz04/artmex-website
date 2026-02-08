import useAuth from "@/hooks/useAuth";
import LoginReport from "@/pages/reports/LoginReport";
import { Outlet } from "react-router-dom";
import Loader from "../Loader";
import ReportsFooter from "./ReportsFooter";
import ReportsHeader from "./ReportsHeader";

export default function ReportsLayout() {

    const { loggedIn, loading } = useAuth();

    if (loading) return <Loader />
    return (
        <div className="min-h-screen
        flex flex-col items-center justify-between
        overflow-hidden bg-gradient-to-t from-indigo-500/5 
        to-pink-500/5">
            <ReportsHeader loggedIn={loggedIn} />
            <main>
                {loggedIn ? <Outlet /> : <LoginReport />}
            </main>
            <ReportsFooter />
        </div>
    )
}
