import {useAuth} from "./provider/authProvider";
import {useNavigate, Outlet} from "react-router-dom";
import Home from "./pages/Home";
import LoginPage from "./LoginPage";

export const ProtectedRoute = () => {
    const { token } = useAuth();
    const navigate = useNavigate();

    // Check if the user is authenticated
    if (!token) {
        // If not authenticated, redirect to the login page
        return  navigate("/login", {replace: true});
    }

    // If authenticated, render the child routes
    return <> <LoginPage /></>;
};