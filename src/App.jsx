import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./components/Home/Home";

import Brands from "./components/Brands/Brands";
import Cart from "./components/Cart/Cart";
import Login from "./components/Login/Login";
import Register from "./components/Register/Register";
import Categories from "./components/Categories/Categories";
import NotFound from "./components/NotFound/NotFound";
import UserContextProvider from "./components/UserContext/UserContext";
import ProtectRoutes from "./components/ProtectRoutes/ProtectRoutes";
import ProductDetails from "./components/ProductDetails/ProductDetails";
import CartContextProvider from "./components/CartContext/CartContext";
import { Toaster } from "react-hot-toast";
import CheckOut from "./components/CheckOut/CheckOut";
import AllOrders from "./components/allorders/allorders";
import BrandDetails from "./components/BrandDetails/BrandDetails";
import CategoryDetails from "./components/CategoryDetails/CategoryDetails";
import WishList from "./components/WishList/WishList";
import WishListContextProvider from "./components/WishListContext/WishListContext";
import ForgetPass from "./components/ForgetPass/ForgetPass";
import VerfiyCode from "./components/VerfiyCode/VerfiyCode";

import ResetPass from "./components/ResetPass/ResetPass";

let routes = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <ProtectRoutes>
            <Home />
          </ProtectRoutes>
        ),
      },

      {
        path: "allorders",
        element: (
          <ProtectRoutes>
            <AllOrders />
          </ProtectRoutes>
        ),
      },
      {
        path: "//allorders",
        element: (
          <ProtectRoutes>
            <AllOrders />
          </ProtectRoutes>
        ),
      },
      {
        path: "checkout",
        element: (
          <ProtectRoutes>
            <CheckOut />
          </ProtectRoutes>
        ),
      },
      {
        path: "brands",
        element: (
          <ProtectRoutes>
            <Brands />{" "}
          </ProtectRoutes>
        ),
      },
      {
        path: "brands/:id",
        element: (
          <ProtectRoutes>
            <BrandDetails />
          </ProtectRoutes>
        ),
      },
      {
        path: "productDetails/:id/:category",
        element: (
          <ProtectRoutes>
            <ProductDetails />
          </ProtectRoutes>
        ),
      },
      {
        path: "cart",
        element: (
          <ProtectRoutes>
            <Cart />
          </ProtectRoutes>
        ),
      },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      {
        path: "categories",
        element: (
          <ProtectRoutes>
            <Categories />
          </ProtectRoutes>
        ),
      },
      {
        path: "categories/:id",
        element: (
          <ProtectRoutes>
            <CategoryDetails />
          </ProtectRoutes>
        ),
      },
      {
        path: "forgetpass",
        element: <ForgetPass />,
      },
      {
        path: "verfiy-code",
        element: <VerfiyCode />,
      },
      {
        path: "reset-password",
        element: <ResetPass />,
      },
      {
        path: "wishlist",
        element: (
          <ProtectRoutes>
            <WishList />
          </ProtectRoutes>
        ),
      },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
function App() {
  return (
    <>
      <UserContextProvider>
        <CartContextProvider>
          <WishListContextProvider>
            <RouterProvider router={routes}></RouterProvider>
          </WishListContextProvider>
        </CartContextProvider>
      </UserContextProvider>
      <Toaster />
    </>
  );
}

export default App;
