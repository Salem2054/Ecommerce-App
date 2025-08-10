import { useEffect, useState } from "react";
import { useFormik } from "formik";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function ForgetPass() {
  const [count, setCount] = useState(0);
  const navigate = useNavigate();

  function submitForm(EnteredEmail) {
    console.log(EnteredEmail);
    axios
      .post(
        "https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords",
        EnteredEmail
      )
      .then((response) => {
        console.log(response.data);
        if (response?.data?.statusMsg === "success") {
          toast.success(response.data.message, {
            position: "top-right",
          });
          navigate("/verfiy-code");
        } else {
          toast.error(response?.data?.message, {
            position: "top-right",
          });
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }
  let formik = useFormik({
    initialValues: {
      email: "",
    },
    onSubmit: submitForm,
  });

  useEffect(() => {}, []);
  return (
    <div>
      <h1 className="text-2xl font-bold pt-5">Forget Password page </h1>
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
              placeholder="Enter your Email to recieve verfiy code"
              className="px-2 py-3 mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-sky-500 sm:text-sm"
              onChange={formik.handleChange}
              value={formik.values.email}
              onBlur={formik.handleBlur}
            />
          </div>
          <button
            className="my-5 flex  justify-center rounded-md border border-transparent bg-green-400 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-opacity-75 cursor-pointer"
            type="submit"
          >
            Verfiy
          </button>
        </div>
      </form>
    </div>
  );
}

export default ForgetPass;
