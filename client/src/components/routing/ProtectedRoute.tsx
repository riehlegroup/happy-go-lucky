import { useAuth } from "@/context/AuthContext";
import { Navigate, Outlet, useLocation } from "react-router-dom";

export interface ProtectedRouteProps {
  requiredAdmin?: boolean; 
}


export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ requiredAdmin = false }) => {
    const { isAuthenticated, isAdmin, isLoadingRole } = useAuth();
    const location = useLocation();

    // Check if the user is authenticated
    if(!isAuthenticated) {
        // Redirect to login page if not authenticated
        return <Navigate to="/login" state={{ from: location }} replace />;
    }
    // If admin is required but user role is still loading, show a loading indicator
    if (requiredAdmin && isLoadingRole) {
        return <div>Loading...</div>; // TODO replace this with a proper loading spinner component
    }

    if(requiredAdmin && !isAdmin) {
        // Redirect to dashboard if user is not and admin but the route requires admin privileges
        return <Navigate to="/dashboard" state={{ from: location }} replace />;
    }

    // If all checks pass, render the protected component
    return <Outlet />;
}