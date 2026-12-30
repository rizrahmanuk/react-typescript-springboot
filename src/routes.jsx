import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { useAuth } from "./provider/authProvider";
import { ProtectedRoute } from "./ProtectedRoute";
import Home from "./pages/Home";
import LoginPage from "./LoginPage";
import HomeEdit from "./pages/HomeEdit";

const Routes = () => {
    const { token } = useAuth();

    // Define public routes accessible to all users
    const routesForPublic = [
        {
            path: "/",
            element: <LoginPage/>,
        },
        {
            path: "/home",
            element: <Home/>,
        },
        {
            path: "/home-edit",
            element: <HomeEdit/>
        }
    ];

    // Define routes accessible only to authenticated users
    const routesForAuthenticatedOnly = [
        {
            path: "/",
            element: <ProtectedRoute />, // Wrap the component in ProtectedRoute
            children: [
                {
                    path: "/home",
                    // element: <div>User Home Page</div>,
                    element: <Home/>,
                },
                {
                    path: "/login",
                    element: <LoginPage/>,
                },
                {
                    path: "/logout",
                    element: <div>Logout</div>,
                },
            ],
        },
    ];

    // Define routes accessible only to non-authenticated users
    const routesForNotAuthenticatedOnly = [

        {
            path: "/",
            element: <LoginPage/>
        },
        {path: "/home", element: <Home/>},

    ];

    // Combine and conditionally include routes based on authentication status
    const router = createBrowserRouter([
        ...routesForPublic,
        ...(!token ? routesForNotAuthenticatedOnly : []),
        ...routesForAuthenticatedOnly,
    ]);

    // Provide the router configuration using RouterProvider
    return <RouterProvider router={router} />;
};

export default Routes;