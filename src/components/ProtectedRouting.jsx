import { Navigate,Outlet } from "react-router";

const ProtectedRoute =()=> {
    
    const currentUser = localStorage.getItem("CurrentUser")
    
    return currentUser ? <Outlet /> : <Navigate to="/" replace />
}

export default ProtectedRoute