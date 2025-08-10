import { useEffect, useState } from "react";
import Navbar from "../Navbar/Navbar";
import { Outlet } from "react-router-dom";
import Footer from "../Footer/Footer";

function Layout() {
  const [count, setCount] = useState(0);

  useEffect(() => {}, []);
  return (
    <>
      <Navbar />
      <div className="container lg:mt-18 mx-auto max-w-7xl">
        <Outlet />
      </div>

      <Footer />
    </>
  );
}

export default Layout;
