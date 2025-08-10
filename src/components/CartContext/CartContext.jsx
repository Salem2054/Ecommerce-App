import axios from "axios";
import { createContext, useEffect, useState } from "react";

export let CartContext = createContext(0);

export default function CartContextProvider(props) {
  const [cartId, setCartId] = useState(null);
  const [numOfCartItems, setNumOfCartItems] = useState(null);
  const [CartItems, setCartItems] = useState([]);
  const [CartTotalPrice, setCartTotalPrice] = useState(null);
  let token = localStorage.getItem("userToken");

  async function addtoCart(prodId) {
    try {
      const response = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/cart",
        {
          productId: prodId,
        },
        {
          headers: {
            token: localStorage.getItem("userToken"),
          },
        }
      );
      getLoggedCartItems();
      return response;
    } catch (error) {
      return error;
    }
  }

  function getLoggedCartItems() {
    axios
      .get("https://ecommerce.routemisr.com/api/v1/cart", {
        headers: {
          token: localStorage.getItem("userToken"),
        },
      })
      .then((response) => {
        setCartId(response?.data?.cartId);
        setNumOfCartItems(response?.data?.numOfCartItems);
        setCartItems(response?.data?.data?.products);

        setCartTotalPrice(response?.data?.data?.totalCartPrice);

        return response;
      })
      .catch((error) => {
        return error;
      });
  }
  async function updateCartProdQnt(prodId, count) {
    try {
      const response = await axios.put(
        `https://ecommerce.routemisr.com/api/v1/cart/${prodId}`,
        {
          count,
        },
        {
          headers: {
            token,
          },
        }
      );
      setCartId(response?.data?.cartId);
      setNumOfCartItems(response?.data?.numOfCartItems);
      setCartItems(response?.data?.data?.products);
      setCartTotalPrice(response?.data?.data?.totalCartPrice);
      return response;
    } catch (error) {
      return error;
    }
  }

  async function deleteCartItem(prodId) {
    try {
      const response = await axios.delete(
        `https://ecommerce.routemisr.com/api/v1/cart/${prodId}`,

        {
          headers: {
            token,
          },
        }
      );
      setCartId(response?.data?.cartId);
      setNumOfCartItems(response?.data?.numOfCartItems);
      setCartItems(response?.data?.data?.products);
      setCartTotalPrice(response?.data?.data?.totalCartPrice);
      return response;
    } catch (error) {
      return error;
    }
  }

  async function deleteAllCartItems() {
    try {
      const response = await axios.delete(
        `https://ecommerce.routemisr.com/api/v1/cart`,

        {
          headers: {
            token,
          },
        }
      );
      setCartId(response?.data?.cartId);
      setNumOfCartItems(response?.data?.numOfCartItems);
      setCartItems(response?.data?.data?.products);
      setCartTotalPrice(response?.data?.data?.totalCartPrice);
      return response;
    } catch (error) {
      return error;
    }
  }

  function resetCart() {
    setCartId(null);
    setNumOfCartItems(0);
    setCartItems(null);
    setCartTotalPrice(0);
  }

  useEffect(() => {
    if (token) {
      getLoggedCartItems();
    }
  }, [token]);
  return (
    <CartContext.Provider
      value={{
        addtoCart,
        cartId,
        numOfCartItems,
        CartItems,
        CartTotalPrice,
        updateCartProdQnt,
        deleteCartItem,
        deleteAllCartItems,
        resetCart,
      }}
    >
      {props.children}
    </CartContext.Provider>
  );
}
