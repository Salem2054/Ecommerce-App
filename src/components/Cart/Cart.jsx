import { useContext, useEffect, useState } from "react";
import { CartContext } from "../CartContext/CartContext";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

function Cart() {
  let {
    numOfCartItems,
    CartItems,
    CartTotalPrice,
    updateCartProdQnt,
    deleteCartItem,
    deleteAllCartItems,
  } = useContext(CartContext);

  async function handleUpdate(prodId, count) {
    let response = await updateCartProdQnt(prodId, count);

    if (response.data.status == "success") {
      toast.success("Product quantity updated successfully", {
        position: "bottom-right",
      });
    } else {
      toast.error("Failed to update product quantity", {
        position: "bottom-right",
      });
    }
  }

  async function handleDelete(prodId) {
    let response = await deleteCartItem(prodId);

    if (response.data.status == "success") {
      toast.success("product deleted successfully", {
        position: "bottom-right",
      });
    } else {
      toast.error("product deletion failed", {
        position: "bottom-right",
      });
    }
  }

  async function handleDeleteCartItems() {
    let response = await deleteAllCartItems();
    console.log(response);
    if (response.data.message == "success") {
      toast.success("Cart items deleted successfully", {
        position: "bottom-right",
      });
    } else {
      toast.error("Failed to delete cart items", {
        position: "bottom-right",
      });
    }
  }
  useEffect(() => {}, []);
  return (
    <>
      {numOfCartItems > 0 ? (
        <div className="py-9">
          <h2 className="text-xl text-green-500 text-center mb-3 ">
            {" "}
            Number of cart Items : {numOfCartItems}
          </h2>
          <h2 className="text-xl text-center mb-6">
            Total Price Of Your Products : {CartTotalPrice}{" "}
            <b className="mx-1">Egp</b>
          </h2>
          <div className="flex justify-center items-center pb-7">
            <button
              onClick={handleDeleteCartItems}
              className="bg-green-500 text-xl text-white py-1.5 px-6 rounded-2xl font-medium text-center cursor-pointer "
            >
              Clear Cart Items
            </button>
          </div>

          <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
            <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th scope="col" className="px-16 py-3">
                    <span className="sr-only">Image</span>
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Product
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Qty
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Price
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {CartItems?.map((item) => {
                  return (
                    <tr
                      key={item.product._id}
                      className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600"
                    >
                      <td className="p-4">
                        <img
                          src={item.product.imageCover}
                          className="w-16 md:w-32 max-w-full max-h-full"
                          alt={item.product.title}
                        />
                      </td>
                      <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                        {item.product.title}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <button
                            onClick={() => {
                              handleUpdate(item.product._id, item.count - 1);
                            }}
                            className="inline-flex items-center justify-center p-1 me-3 text-sm font-medium h-6 w-6 text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700"
                            type="button"
                          >
                            <span className="sr-only">Quantity button</span>
                            <svg
                              className="w-3 h-3"
                              aria-hidden="true"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 18 2"
                            >
                              <path
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M1 1h16"
                              />
                            </svg>
                          </button>
                          <div>
                            <input
                              type="number"
                              id="first_product"
                              className="bg-gray-50 w-14 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block px-2.5 py-1 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                              placeholder={item.count}
                              required
                            />
                          </div>
                          <button
                            onClick={() => {
                              handleUpdate(item.product._id, item.count + 1);
                            }}
                            className="inline-flex items-center justify-center h-6 w-6 p-1 ms-3 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700"
                            type="button"
                          >
                            <span className="sr-only">Quantity button</span>
                            <svg
                              className="w-3 h-3"
                              aria-hidden="true"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 18 18"
                            >
                              <path
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 1v16M1 9h16"
                              />
                            </svg>
                          </button>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                        {item.price} <strong>Egp</strong>
                      </td>
                      <td className="px-6 py-4">
                        <a
                          onClick={() => {
                            handleDelete(item.product._id);
                          }}
                          href="#"
                          className="font-medium text-red-600 dark:text-red-500 hover:underline"
                        >
                          Remove
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <Link to="/checkout">
            <button className="w-full text-2xl text-white py-2 bg-green-500 rounded-md my-3 cursor-pointer font-bold hover:bg-green-300 hover:text-gray-800">
              Check Out{" "}
            </button>
          </Link>
        </div>
      ) : (
        <div className="h-screen flex justify-center items-center">
          <h2 className="text-3xl font-bold text-green-500 text-center py-5">
            there is no products in your cart{" "}
          </h2>
        </div>
      )}
    </>
  );
}

export default Cart;
