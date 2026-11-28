import { Routes, Route } from "react-router"
import { useEffect } from "react"
import SignUp from "../pages/SignUp"
import Login from "../pages/Login"
import Home from "../pages/Home"
import CarDetail from "../pages/CarDetail"
import AOS from 'aos';
import 'aos/dist/aos.css';
import UnAuthorized from "../pages/UnAuthorized"
import ProtectedRoute from "../components/ProtectedRouting"

const Navigation = () => {

    useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

    return (
        <Routes>
            <Route path="/" element={<SignUp />} />
            <Route path="/login" element={<Login />} />
            <Route element={<ProtectedRoute />}>
                <Route path="/home" element={<Home />} />
                <Route path="/car/:id" element={<CarDetail />} />
            </Route>
            <Route path="*" element={<UnAuthorized />} />
        </Routes>
    )
}

export default Navigation