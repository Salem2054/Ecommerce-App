import { NavLink, useNavigate } from "react-router-dom";
import logo from "../../assets/images/freshcart-logo.svg";
import { useContext } from "react";
import { UserContext } from "../UserContext/UserContext";
import { CartContext } from "../CartContext/CartContext";
import { WishListContext } from "../WishListContext/WishListContext";

function Navbar() {
  let { userLogin, setUserLogin } = useContext(UserContext);
  let { numOfCartItems } = useContext(CartContext);
  let { wishList } = useContext(WishListContext);
  let navigate = useNavigate();

  function handleLogOut() {
    localStorage.removeItem("userToken");
    setUserLogin(null);

    navigate("/login");
  }
  return (
    <nav className="bg-slate-300 static lg:fixed top-0 start-0 end-0 z-50">
      <div className="container justify-between m-auto max-w-7xl flex flex-col md:flex-row py-3 px-3">
        <div className="flex flex-col items-center md:flex-row">
          <NavLink to="">
            <img src={logo} alt=""></img>
          </NavLink>

          {userLogin !== null ? (
            <>
              <ul className="flex flex-col items-center md:flex-row">
                <li className="text-xl mx-3 text-slate-800 py-2">
                  <NavLink
                    to=""
                    className="relative before:transition-[width] before:duration-300 hover:before:w-full before:absolute before:w-0 before:h-1 before:bg-red-500 before:top-full before:start-0"
                  >
                    Home
                  </NavLink>
                </li>

                <li className="text-xl mx-3 text-slate-800 py-2">
                  <NavLink
                    to="/categories"
                    className="relative before:transition-[width] before:duration-300 hover:before:w-full before:absolute before:w-0 before:h-1 before:bg-red-500 before:top-full before:start-0"
                  >
                    Categories
                  </NavLink>
                </li>
                <li className="text-xl mx-3 text-slate-800 py-2">
                  <NavLink
                    to="/brands"
                    className="relative before:transition-[width] before:duration-300 hover:before:w-full before:absolute before:w-0 before:h-1 before:bg-red-500 before:top-full before:start-0"
                  >
                    Brands
                  </NavLink>
                </li>
                <li className="text-xl mx-3 text-slate-800 py-2">
                  <NavLink
                    to="/cart"
                    className="relative before:transition-[width] before:duration-300 hover:before:w-full before:absolute before:w-0 before:h-1 before:bg-red-500 before:top-full before:start-0"
                  >
                    Cart
                    {numOfCartItems ? (
                      <div className="absolute inline-flex items-center justify-center w-6 h-6 text-xs font-bold text-white bg-green-500  rounded-full -top-4 -end-6 ">
                        {numOfCartItems}
                      </div>
                    ) : null}
                  </NavLink>
                </li>
                <li className="text-xl mx-3 text-slate-800 py-2">
                  <NavLink
                    to="/wishlist"
                    className="relative before:transition-[width] before:duration-300 hover:before:w-full before:absolute before:w-0 before:h-1 before:bg-red-500 before:top-full before:start-0"
                  >
                    WishList
                    {wishList.length > 0 ? (
                      <div className="absolute inline-flex items-center justify-center w-6 h-6 text-xs font-bold text-white bg-red-500  rounded-full -top-4 -end-6 ">
                        {wishList.length}
                      </div>
                    ) : null}
                  </NavLink>
                </li>
              </ul>
            </>
          ) : null}
        </div>
        <div>
          <ul className="flex flex-col md:flex-row items-center gap-5">
            {userLogin == null ? (
              <>
                {" "}
                <li className="text-xl mx-2 text-slate-800 py-2">
                  <NavLink to="/register">Register</NavLink>
                </li>
                <li className="text-xl mx-2 text-slate-800 py-2">
                  <NavLink to="/login">Login</NavLink>
                </li>
              </>
            ) : (
              <li
                onClick={handleLogOut}
                className="text-xl mx-2 text-slate-800 py-2"
              >
                <span className="cursor-pointer">Log out </span>
              </li>
            )}

            <li className="flex gap-3">
              <a href="">
                <i className="fab fa-facebook fa-lg"></i>
              </a>
              <a href="">
                <i className="fab fa-linkedin fa-lg"></i>
              </a>
              <a href="">
                <i className="fab fa-youtube fa-lg"></i>
              </a>

              <a href="">
                <i className="fab fa-tiktok fa-lg"></i>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
