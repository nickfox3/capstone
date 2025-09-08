import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../pages/Home";
import Shop from "../pages/Shop";
import ComicDetail from "../pages/ComicDetail";
import RareComicDetail from "../pages/RareComicDetail";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";   // public
import About from "../pages/About";
import Contact from "../pages/Contact";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import ComicBookViewer from "../components/ComicBookViewer";
import RegisterForm from "../components/RegisterForm";
import RequireAuth from "./RequireAuth";         
import GuestOnly from "./GuestOnly";
import NotFound from "./NotFound";

// Admin pages
import AdminDashboard from "../pages/AdminDashboard";
import AdminComics from "../pages/AdminComics";

export default function AppRoutes() {
  return (
    <Routes>
      {/* public */}
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/comic/:id" element={<ComicDetail />} />
      <Route path="/rare/:id" element={<RareComicDetail />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />

      {/* guest-only */}
      <Route element={<GuestOnly />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/register" element={<RegisterForm />} />
      </Route>

      {/* protected (logged-in users) */}
      <Route element={<RequireAuth />}>
        <Route path="/comic-viewer" element={<ComicBookViewer />} />
      </Route>

      {/* ADMIN-only */}
      <Route element={<RequireAuth roles={["ADMIN"]} />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/comics" element={<AdminComics />} />
      </Route>

      {/* 404 */}
      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}
