import { Navigate } from "react-router-dom";
import { getCurrentUser } from "../utils/localStorage";

export default function ProtectedRoute({ children }: any) {
    const user = getCurrentUser();

    if (!user) return <Navigate to="/" />;
    return children;
}
