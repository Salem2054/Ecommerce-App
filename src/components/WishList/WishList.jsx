import { useContext, useEffect, useState } from "react";
import { WishListContext } from "../WishListContext/WishListContext";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

function WishList() {
  let { wishList, deleteWishlistItem, getLoggedWishlist, resetWishlist } =
    useContext(WishListContext);

  async function handleDeleteItem(prodId) {
    let response = await deleteWishlistItem(prodId);
    if (response.data.status === "success") {
      toast.success(response.message, {
        position: "top-right",
      });
      getLoggedWishlist();
    } else {
      toast.error(response.message, {
        position: "top-right",
      });
    }
  }

  useEffect(() => {}, []);
  return (
    <>
      {wishList.length > 0 ? (
        <div className="py-9">
          <h2 className="text-xl font-medium text-green-500 text-center mb-3 py-5 ">
            {" "}
            Number of wishList Items : {wishList.length}
          </h2>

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
                {wishList?.map((wishItem) => {
                  return (
                    <tr
                      key={wishItem._id}
                      className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600"
                    >
                      <td className="p-4">
                        <img
                          src={wishItem.imageCover}
                          className="w-16 md:w-32 max-w-full max-h-full"
                          alt=""
                        />
                      </td>
                      <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                        {wishItem.title}
                        <p className="font-light py-1">
                          {wishItem.description}
                        </p>
                      </td>
                      <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                        {wishItem.quantity}
                      </td>

                      <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                        {wishItem.price} <strong>Egp</strong>
                      </td>
                      <td className="px-6 py-4">
                        <a
                          onClick={() => {
                            handleDeleteItem(wishItem.id);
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

          <button
            onClick={() => {
              resetWishlist();
            }}
            className="w-full text-2xl text-white py-2 bg-green-500 rounded-md my-3 cursor-pointer font-bold hover:bg-green-300 hover:text-gray-800"
          >
            Clear WishList
          </button>
        </div>
      ) : (
        <div className="h-screen flex justify-center items-center">
          <h2 className="text-3xl font-bold text-green-500 text-center py-5">
            there is no products in your wishList{" "}
          </h2>
        </div>
      )}
    </>
  );
}

export default WishList;
