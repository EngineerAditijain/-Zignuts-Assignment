import { createBrowserRouter } from "react-router-dom";
import Signup from "./pages/sign-up/Signup";
import Login from "./pages/login/Login";

import Products from "./pages/products/Products";
// import ProductDetails from "./pages/ProductDetails";
// import EditProfile from "./pages/EditProfile";
// import ChangePassword from "./pages/ChangePassword";
import ProtectedRoute from "./components/ProtectedRoute";
import ProductDetails from "./pages/product-detail/ProductDetails";
import EditProfile from "./pages/profile/EditProfile";
import ChangePassword from "./pages/change-password/ChangePassword";

export const router = createBrowserRouter([
    { path: "/", element: <Login /> },
    { path: "/signup", element: <Signup /> },

    {
        path: "/products",
        element: (
            <ProtectedRoute>
                <Products />
            </ProtectedRoute>
        ),
    },

    {
        path: "/products/:id",
        element: (
            <ProtectedRoute>
                <ProductDetails />
            </ProtectedRoute>
        ),
    },

    {
        path: "/edit-profile",
        element: (
            <ProtectedRoute>
                <EditProfile />
            </ProtectedRoute>
        ),
    },

    {
        path: "/change-password",
        element: (
            <ProtectedRoute>
                <ChangePassword />
            </ProtectedRoute>
        ),
    },
]);
