import axios from "axios";
import { useFormik } from "formik";
import { useContext, useEffect, useState } from "react";
import { CartContext } from "../CartContext/CartContext";
import toast from "react-hot-toast";

function CheckOut() {
  let { cartId, resetCart } = useContext(CartContext);
  const [payOnline, setPayOnline] = useState(true);

  function payCash(inputValues) {
    console.log("cart id", cartId);
    axios
      .post(
        `https://ecommerce.routemisr.com/api/v1/orders/${cartId}`,
        {
          shippingAddress: inputValues,
        },
        {
          headers: {
            token: localStorage.getItem("userToken"),
          },
        }
      )
      .then((response) => {
        console.log(response.data);
        if (response.data.status == "success") {
          toast.success("your order placed successfully ", {
            position: "bottom-right",
          });
          resetCart();
        } else {
          toast.error("your order failed to place ", {
            position: "bottom-right",
          });
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }

  function handlePayOnline(inputValues) {
    axios
      .post(
        `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:5173/`,
        {
          shippingAddress: inputValues,
        },
        {
          headers: {
            token: localStorage.getItem("userToken"),
          },
        }
      )
      .then((response) => {
        console.log(response);
        if (response.data.status == "success") {
          toast.success("your online order placed successfully", {
            position: "bottom-right",
          });
          window.location.href = response.data.session.url;
        }
      })
      .catch((error) => {
        console.log(error);
        toast.error("your online payment faild !", {
          position: "bottom-right",
        });
      });
  }

  function detectPaymentMethod(inputValues) {
    if (payOnline === true) {
      handlePayOnline(inputValues);
    } else {
      payCash(inputValues);
    }
  }

  let formik = useFormik({
    initialValues: {
      details: "",
      phone: "",
      city: "",
    },
    onSubmit: detectPaymentMethod,
  });

  useEffect(() => {}, []);
  return (
    <div className="bg-gray-100 flex h-screen  justify-center px-4 sm:px-6 lg:px-8 py-18">
      <div className="w-full max-w-md space-y-8">
        <div className="bg-white shadow-md rounded-md p-6">
          <img
            className="mx-auto h-12 w-auto"
            src="https://www.svgrepo.com/show/499664/user-happy.svg"
            alt
          />
          <h2 className="my-3 text-center text-3xl font-bold tracking-tight text-gray-900">
            Check Out Now
          </h2>
          <form className="space-y-6" onSubmit={formik.handleSubmit}>
            <div>
              <label
                htmlFor="details"
                className="block text-sm font-medium text-gray-700"
              >
                Details
              </label>
              <div className="mt-1">
                <input
                  name="details"
                  type="text"
                  className="px-2 py-3 mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-sky-500 sm:text-sm"
                  onChange={formik.handleChange}
                  value={formik.values.details}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-gray-700"
              >
                phone
              </label>
              <div className="mt-1">
                <input
                  name="phone"
                  type="tel"
                  className="px-2 py-3 mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-sky-500 sm:text-sm"
                  onChange={formik.handleChange}
                  value={formik.values.phone}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="city"
                className="block text-sm font-medium text-gray-700"
              >
                City
              </label>
              <div className="mt-1">
                <input
                  name="city"
                  type="text"
                  className="px-2 py-3 mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-sky-500 sm:text-sm"
                  onChange={formik.handleChange}
                  value={formik.values.city}
                />
              </div>
            </div>

            <div>
              <button
                onClick={() => {
                  setPayOnline(false);
                }}
                type="submit"
                className="flex w-full justify-center rounded-md border border-transparent bg-green-400 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-opacity-75 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 cursor-pointer my-5"
              >
                Pay Cash
              </button>
              <p className="my-3 flex justify-center">______ OR _______ </p>
              <button
                onClick={() => {
                  setPayOnline(true);
                }}
                type="submit"
                className="flex w-full justify-center rounded-md border border-transparent bg-green-400 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-opacity-75 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 cursor-pointer my-5"
              >
                Pay Online
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CheckOut;
