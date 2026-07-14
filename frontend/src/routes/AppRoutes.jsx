import { Route, Routes } from "react-router";
import Home from "../pages/public/Home";
import Login from "../pages/auth/Login";
import SignUp from "../pages/auth/SignUp";
import NotFound from "../pages/public/NotFound";
import Navbar from "../components/Navbar";
import Menu from "../pages/public/Menu";
import MenuDetails from "../pages/public/MenuDetails";
import Cart from "../pages/cart/Cart";
import Payment from "../pages/payment/Payment";
import Success from "../pages/payment/Success";
import Failure from "../pages/payment/Failure";
import Dashboard from "../admin/Dashboard";
import UserManagement from "../admin/UserManagement";
import FoodManagement from "../admin/FoodManagement";
import OrderManagement from "../admin/OrderManagement";
import AddFood from "../admin/food/AddFood";
import EditFood from "../admin/food/EditFood";
import { useSelector } from "react-redux";

const AppRoutes = () => {

  const { user } =useSelector((state) => state.auth)
  
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/success" element={<Success />} />
        <Route path="/failure" element={<Failure />} />

        {user?.role == "admin" && (
        <Route path="/admin/" element={<Dashboard />}>
          <Route index element={<UserManagement />} />
          <Route path="user-management" element={<UserManagement />} />
          <Route path="food-management" element={<FoodManagement />} />
          <Route path="order-management" element={<OrderManagement />} />
          <Route path="add-food" element={<AddFood />} />
          <Route path="edit-food" element={<EditFood />} />
        </Route>
      )}
        
        <Route path="/menu/:id" element={<MenuDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default AppRoutes;
