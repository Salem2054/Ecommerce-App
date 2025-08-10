import axios from "axios";
import { createContext, useEffect, useState } from "react";

export let WishListContext = createContext(0);

export default function WishListContextProvider(props) {
  const [wishList, setWishList] = useState([]);
  const [wishlistItemImage, setWishlistItemImage] = useState(null);
  const [wishlistItemTitle, setWishlistItemTitle] = useState(null);
  const [wishlistItemPrice, setWishlistItemPrice] = useState(null);
  const [wishlistItemId, setWishlistItemId] = useState(null);
  const [wishlistItemQuantity, setWishlistItemQuantity] = useState(null);
  let token = localStorage.getItem("userToken");

  async function addProdtoWishList(prodId) {
    try {
      const response = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/wishlist",
        {
          productId: prodId,
        },
        {
          headers: {
            token: localStorage.getItem("userToken"),
          },
        }
      );

      getLoggedWishlist();
      return response;
    } catch (error) {
      console.log(error);
      return error;
    }
  }

  async function getLoggedWishlist() {
    try {
      const response = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/wishlist",

        {
          headers: {
            token: localStorage.getItem("userToken"),
          },
        }
      );
      console.log(response?.data?.data);
      setWishList(response?.data?.data);
      setWishlistItemImage(response?.data?.data?.imageCover);
      setWishlistItemTitle(response?.data?.data?.title);
      setWishlistItemPrice(response?.data?.data?.price);
      setWishlistItemQuantity(response?.data?.data?.quantity);
      setWishlistItemId(response?.data?.data?._id);

      return response;
    } catch (error) {
      console.log(error);
      return error;
    }
  }
  function resetWishlist() {
    setWishList([]);
  }
  async function deleteWishlistItem(prodId) {
    try {
      const response = await axios.delete(
        `https://ecommerce.routemisr.com/api/v1/wishlist/${prodId}`,

        {
          headers: {
            token: localStorage.getItem("userToken"),
          },
        }
      );

      return response;
    } catch (error) {
      console.log(error);
      return error;
    }
  }

  useEffect(() => {
    if (token) {
      getLoggedWishlist();
    }
  }, [token]);
  return (
    <WishListContext.Provider
      value={{
        addProdtoWishList,
        wishList,
        deleteWishlistItem,
        getLoggedWishlist,
        resetWishlist,
      }}
    >
      {props.children}
    </WishListContext.Provider>
  );
}
