import { useContext, useEffect, useState } from "react";

import axios from "axios";

import Spinner from "../Spinner/Spinner";
import { Link } from "react-router-dom";
import { CartContext } from "../CartContext/CartContext";
import toast from "react-hot-toast";
import { WishListContext } from "../WishListContext/WishListContext";
import WishList from "./../WishList/WishList";

function RecentProducts() {
  const [RecentProducts, setRecentProducts] = useState(null);
  const [selectedProdId, setSelectedProdId] = useState(null);
  let { addtoCart } = useContext(CartContext);
  let { addProdtoWishList } = useContext(WishListContext);

  function getRecentProducts() {
    // API call to get recent products
    axios
      .get("https://ecommerce.routemisr.com/api/v1/products")
      .then(({ data }) => {
        setRecentProducts(data?.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }

  async function addprodToCart(prodId) {
    let response = await addtoCart(prodId);

    console.log(response.data.status);
    if (response?.data?.status == "success") {
      toast.success(response?.data?.message, {
        position: "top-right",
      });
    } else {
      toast.error(response?.data?.message, {
        position: "top-right",
      });
    }
  }

  async function handleAddToWishList(prodId) {
    setSelectedProdId(prodId !== selectedProdId ? prodId : null);

    let response = await addProdtoWishList(prodId);
    if (response.data.status === "success") {
      toast.success(response.data.message + "❤️", {
        position: "top-right",
      });
    } else {
      toast.error(response.data.message, {
        position: "top-right",
      });
    }
  }

  useEffect(() => {
    getRecentProducts();
  }, []);
  return (
    <>
      {RecentProducts?.length > 0 ? (
        <>
          <div className="flex flex-wrap gap-y-3">
            {RecentProducts?.map((product) => {
              return (
                <div className="w-full md:w-1/3 lg:1/4 xl:w-1/5 ">
                  <div className="product p-3  ">
                    <Link
                      to={`/productDetails/${product.id}/${product.category.name}`}
                    >
                      <img
                        src={product.imageCover}
                        alt={product.title}
                        className="w-full"
                      />
                      <div className="flex justify-between items-center py-2 relative">
                        <span className="text-green-600">
                          {product.category.name}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold py-1">
                        {product.title.split(" ").slice(0, 2).join(" ")}
                      </h3>
                      <div className="flex justify-between py-2">
                        <span>{product.price} Egp </span>
                        <span>
                          <i className="fas fa-star text-yellow-300"></i>
                          {product.ratingsAverage}
                        </span>
                      </div>
                    </Link>

                    <div className="flex py-4 justify-end  w-fit ms-auto">
                      {product.id == selectedProdId ? (
                        <i
                          class="fa-solid fa-heart fa-xl cursor-pointer"
                          style={{ color: "red" }}
                          onClick={() => {}}
                        ></i>
                      ) : (
                        <i
                          class="fa-regular fa-heart fa-xl cursor-pointer "
                          onClick={() => {
                            handleAddToWishList(product.id);
                          }}
                        ></i>
                      )}
                    </div>

                    <button
                      className="w-full bg-green-500 text-xl text-white py-2 mt-5 rounded-md cursor-pointer"
                      onClick={() => {
                        addprodToCart(product.id);
                      }}
                    >
                      Add to cart
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <Spinner />
      )}
    </>
  );
}

export default RecentProducts;
