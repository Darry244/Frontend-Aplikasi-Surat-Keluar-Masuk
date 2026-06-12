import { Outlet } from "react-router-dom";
import NavbarComponent from "./components/NavbarComponent";
import AuthProvider from "./contexts/AuthContext";

export default function Template() {
    return (
        <>
        <AuthProvider>
            <NavbarComponent />
            <Outlet />
        </AuthProvider>
        </>
    )
}