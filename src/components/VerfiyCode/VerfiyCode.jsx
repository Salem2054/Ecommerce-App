import { useEffect, useState } from "react";
import { useFormik } from "formik";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function VerfiyCode() {
  const [count, setCount] = useState(0);
  const navigate = useNavigate();

  function submitForm(resetCode) {
    console.log(resetCode);
    axios
      .post(
        "https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode",
        resetCode
      )
      .then((response) => {
        console.log(response.data);
        if (response.data.status === "Success") {
          toast.success("Code is valid");
          navigate("/reset-password");
        }
      })
      .catch((error) => {
        console.log(error.response.data.message);
        toast.error(error.response.data.message, {
          position: "top-right",
        });
      });
  }

  let formik = useFormik({
    initialValues: {
      resetCode: "",
    },
    onSubmit: submitForm,
  });

  useEffect(() => {}, []);
  return (
    <form onSubmit={formik.handleSubmit}>
      <div className="py-6">
        <label
          htmlFor="resetCode"
          className="block text-sm font-medium text-gray-700"
        >
          Reset Code
        </label>
        <div className="mt-1">
          <input
            name="resetCode"
            type="text"
            placeholder="Enter code sent to your email"
            className="px-2 py-3 mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-sky-500 sm:text-sm"
            onChange={formik.handleChange}
            value={formik.values.resetCode}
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
  );
}

export default VerfiyCode;
