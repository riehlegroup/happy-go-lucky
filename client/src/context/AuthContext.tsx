import usersApi from "@/services/api/users";
import AuthStorage from "@/services/storage/auth";
import ProjectStorage from "@/services/storage/project";
import { User, UserRole } from "@/types/models";
import { createContext, useContext, useEffect, useState } from "react";

interface AuthContextType {
    user: Partial<User> | null;
    userRole: UserRole | null;
    isAdmin: boolean;
    isAuthenticated: boolean;
    isLoadingRole: boolean;
    login: (token: string, userData: Partial<User>) => void;
    logout: () => void;
    updateUser: (updatedUserData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {    
    const [user, setUser] = useState<Partial<User> | null>(() => AuthStorage.getInstance().getUser());
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => AuthStorage.getInstance().isAuthenticated());
    const [isLoadingRole, setIsLoadingRole] = useState<boolean>(false);
    const [userRole, setUserRole] = useState<UserRole | null>(null);
    const isAdmin = userRole === UserRole.ADMIN;

    const logout: () => void = () => {
        AuthStorage.getInstance().clear();
        ProjectStorage.getInstance().clearSelectedProjectId();
        setUser(null);
        setUserRole(null);
        setIsAuthenticated(false);
    };

    const login: (token: string, userData: Partial<User>) => void = (token, userData) => {
        AuthStorage.getInstance().setToken(token);
        AuthStorage.getInstance().setUser(userData);
        setUser(userData);
        setUserRole(userData.userRole || UserRole.USER);
        setIsAuthenticated(true);
    }

    const updateUser: (updatedUserData: Partial<User>) => void = (updatedUserData) => {
        const currentUser = AuthStorage.getInstance().getUser();
        if (currentUser) {
            const newUserData = { ...currentUser, ...updatedUserData };
            AuthStorage.getInstance().setUser(newUserData);
            setUser(newUserData);
            setUserRole(newUserData.userRole || UserRole.USER);
        }
    }

    useEffect(() => {
        if (!isAuthenticated || !user?.email) {
            return;
        }

        let cancelled = false;
        const email = user.email;

        const fetchRole = async () => {
            setIsLoadingRole(true);
            try {
                const fetchedRole = await usersApi.getUserRole(email);
                if (cancelled) return;

                if (fetchedRole) {
                    const parsedRole = fetchedRole as UserRole;
                    setUserRole(parsedRole);
                    AuthStorage.getInstance().setUserRole(parsedRole);
                    setUser((prev) => (prev ? { ...prev, userRole: parsedRole } : prev));
                } else {
                    setUserRole(null);
                }
            } catch (error) {
                if (cancelled) return;
                console.error("Error fetching user role:", error);
            } finally {
                if (!cancelled) {
                    setIsLoadingRole(false);
                }
            }
        };

        fetchRole();

        return () => {
            cancelled = true;
        };
    }, [isAuthenticated, user?.email]);

    return (
        <AuthContext.Provider
            value={{
                user,
                userRole,
                isAdmin,
                isAuthenticated,
                isLoadingRole,
                login,
                logout,
                updateUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );

}


export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};

export default AuthContext;