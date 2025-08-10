import { useContext, useEffect, useState } from "react";
import { useFormik } from "formik";
import toast from "react-hot-toast";
import axios from "axios";
import { UserContext } from "../UserContext/UserContext";
import { useNavigate } from "react-router-dom";

function ResetPass() {
  let { setUserLogin } = useContext(UserContext);
  const navigate = useNavigate();

  function submitForm(values) {
    console.log(values);
    axios
      .put("https://ecommerce.routemisr.com/api/v1/auth/resetPassword", values)
      .then((response) => {
        console.log(response.data.token);
        toast.success("password reset successfully");
        localStorage.setItem("userToken", response.data.token);
        setUserLogin(response.data.token);
        navigate("/");
      })
      .catch((error) => {
        console.log(error);
        toast.error(error.response.data.message, {
          position: "top-right",
        });
      });
  }

  let formik = useFormik({
    initialValues: {
      email: "",
      newPassword: "",
    },
    onSubmit: submitForm,
  });

  useEffect(() => {}, []);
  return (
    <div>
      <h1 className="text-2xl text-center font-bold pt-5">
        Reset your acount password
      </h1>
      <form onSubmit={formik.handleSubmit}>
        <div className="py-6">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700"
          >
            Email
          </label>
          <div className="mt-1">
            <input
              name="email"
              type="email"
              placeholder="Enter your Email "
              className="px-2 py-3 mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-sky-500 sm:text-sm"
              onChange={formik.handleChange}
              value={formik.values.email}
              onBlur={formik.handleBlur}
            />
          </div>
          <div className="mt-4">
            <label
              htmlFor="newPassword"
              className="block text-sm font-medium text-gray-700"
            >
              New password
            </label>
            <div className="mt-1">
              <input
                name="newPassword"
                type="password"
                placeholder="Enter your new password "
                className="px-2 py-3 mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-sky-500 sm:text-sm"
                onChange={formik.handleChange}
                value={formik.values.newPassword}
                onBlur={formik.handleBlur}
              />
            </div>
          </div>

          <button
            className="my-5 flex  justify-center rounded-md border border-transparent bg-green-400 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-opacity-75 cursor-pointer"
            type="submit"
          >
            Reset password
          </button>
        </div>
      </form>
    </div>
  );
}

export default ResetPass;
