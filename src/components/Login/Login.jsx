import axios from "axios";
import { useFormik } from "formik";
import { useContext, useState } from "react";
import * as yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../UserContext/UserContext";

function Register() {
  const [errMsg, setErrMsg] = useState("");
  const [sucessMsg, setSuccessMsg] = useState("");
  const [isLoading, setisLoading] = useState(false);
  let navigate = useNavigate();
  let { setUserLogin } = useContext(UserContext);

  async function submitForm(values) {
    setisLoading(true);
    axios
      .post("https://ecommerce.routemisr.com/api/v1/auth/signin", values)
      .then(({ data }) => {
        setSuccessMsg(data?.message);
        setErrMsg("");
        setisLoading(false);
        if (data.message === "success" && data?.token) {
          localStorage.setItem("userToken", data?.token);
          setUserLogin(data?.token);
          navigate("/");
        }
      })
      .catch((error) => {
        setErrMsg(error?.response?.data?.message || "Registration failed");
        console.error("Submission Error:", error);
        setisLoading(false);
      });
  }

  let validationSchema = yup.object().shape({
    email: yup.string().email("Invalid email").required("Email is required"),
    password: yup.string().required("Password is required"),
  });
  let formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    onSubmit: submitForm,
    validationSchema,
  });
  return (
    <>
      <div className="bg-gray-100 flex h-screen  justify-center px-4 sm:px-6 lg:px-8 py-18">
        <div className="w-full max-w-md space-y-8">
          <div className="bg-white shadow-md rounded-md p-6">
            <img
              className="mx-auto h-12 w-auto"
              src="https://www.svgrepo.com/show/499664/user-happy.svg"
              alt
            />
            <h2 className="my-3 text-center text-3xl font-bold tracking-tight text-gray-900">
              Login
            </h2>
            <form className="space-y-6" onSubmit={formik.handleSubmit}>
              <div>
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
                    className="px-2 py-3 mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-sky-500 sm:text-sm"
                    onChange={formik.handleChange}
                    value={formik.values.email}
                    onBlur={formik.handleBlur}
                  />
                </div>
                {formik.errors.email && formik.touched.email ? (
                  <div
                    className="mt-5 flex items-center justify-between p-5 leading-normal text-red-600 bg-red-100 rounded-lg"
                    role="alert"
                  >
                    <p>{formik.errors.email}</p>
                    <svg
                      onclick="return this.parentNode.remove();"
                      className="inline w-4 h-4 fill-current ml-2 hover:opacity-80 cursor-pointer"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 512 512"
                    >
                      <path d="M256 0C114.6 0 0 114.6 0 256s114.6 256 256 256s256-114.6 256-256S397.4 0 256 0zM256 464c-114.7 0-208-93.31-208-208S141.3 48 256 48s208 93.31 208 208S370.7 464 256 464zM359.5 133.7c-10.11-8.578-25.28-7.297-33.83 2.828L256 218.8L186.3 136.5C177.8 126.4 162.6 125.1 152.5 133.7C142.4 142.2 141.1 157.4 149.7 167.5L224.6 256l-74.88 88.5c-8.562 10.11-7.297 25.27 2.828 33.83C157 382.1 162.5 384 167.1 384c6.812 0 13.59-2.891 18.34-8.5L256 293.2l69.67 82.34C330.4 381.1 337.2 384 344 384c5.469 0 10.98-1.859 15.48-5.672c10.12-8.562 11.39-23.72 2.828-33.83L287.4 256l74.88-88.5C370.9 157.4 369.6 142.2 359.5 133.7z" />
                    </svg>
                  </div>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700"
                >
                  password
                </label>
                <div className="mt-1">
                  <input
                    name="password"
                    type="password"
                    className="px-2 py-3 mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-sky-500 sm:text-sm"
                    onChange={formik.handleChange}
                    value={formik.values.password}
                    onBlur={formik.handleBlur}
                  />
                </div>
                {formik.errors.password && formik.touched.password ? (
                  <div
                    className="mt-5 flex items-center justify-between p-5 leading-normal text-red-600 bg-red-100 rounded-lg"
                    role="alert"
                  >
                    <p>{formik.errors.password}</p>
                    <svg
                      onclick="return this.parentNode.remove();"
                      className="inline w-4 h-4 fill-current ml-2 hover:opacity-80 cursor-pointer"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 512 512"
                    >
                      <path d="M256 0C114.6 0 0 114.6 0 256s114.6 256 256 256s256-114.6 256-256S397.4 0 256 0zM256 464c-114.7 0-208-93.31-208-208S141.3 48 256 48s208 93.31 208 208S370.7 464 256 464zM359.5 133.7c-10.11-8.578-25.28-7.297-33.83 2.828L256 218.8L186.3 136.5C177.8 126.4 162.6 125.1 152.5 133.7C142.4 142.2 141.1 157.4 149.7 167.5L224.6 256l-74.88 88.5c-8.562 10.11-7.297 25.27 2.828 33.83C157 382.1 162.5 384 167.1 384c6.812 0 13.59-2.891 18.34-8.5L256 293.2l69.67 82.34C330.4 381.1 337.2 384 344 384c5.469 0 10.98-1.859 15.48-5.672c10.12-8.562 11.39-23.72 2.828-33.83L287.4 256l74.88-88.5C370.9 157.4 369.6 142.2 359.5 133.7z" />
                    </svg>
                  </div>
                ) : null}
              </div>
              <div>
                <Link to={`/forgetpass`}>
                  <h2>Forget password?</h2>
                </Link>
              </div>

              <div>
                <button
                  type="submit"
                  className="flex w-full justify-center rounded-md border border-transparent bg-sky-400 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-opacity-75 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 cursor-pointer "
                >
                  {isLoading ? (
                    <i className="fa-solid fa-spinner fa-spin"></i>
                  ) : (
                    "Login now"
                  )}
                </button>
              </div>

              {errMsg ? (
                <div
                  className="mt-5 flex items-center justify-between p-5 leading-normal text-red-600 bg-red-100 rounded-lg"
                  role="alert"
                >
                  <p>{errMsg}</p>
                  <svg
                    className="inline w-4 h-4 fill-current ml-2 hover:opacity-80 cursor-pointer"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 512 512"
                  >
                    <path d="M256 0C114.6 0 0 114.6 0 256s114.6 256 256 256s256-114.6 256-256S397.4 0 256 0zM256 464c-114.7 0-208-93.31-208-208S141.3 48 256 48s208 93.31 208 208S370.7 464 256 464zM359.5 133.7c-10.11-8.578-25.28-7.297-33.83 2.828L256 218.8L186.3 136.5C177.8 126.4 162.6 125.1 152.5 133.7C142.4 142.2 141.1 157.4 149.7 167.5L224.6 256l-74.88 88.5c-8.562 10.11-7.297 25.27 2.828 33.83C157 382.1 162.5 384 167.1 384c6.812 0 13.59-2.891 18.34-8.5L256 293.2l69.67 82.34C330.4 381.1 337.2 384 344 384c5.469 0 10.98-1.859 15.48-5.672c10.12-8.562 11.39-23.72 2.828-33.83L287.4 256l74.88-88.5C370.9 157.4 369.6 142.2 359.5 133.7z" />
                  </svg>
                </div>
              ) : null}
              {sucessMsg ? (
                <div
                  className="mt-5 flex items-center justify-between p-5 leading-normal text-green-600 bg-green-100 rounded-lg"
                  role="alert"
                >
                  <p>{sucessMsg}</p>
                  <svg
                    className="inline w-4 h-4 fill-current ml-2 hover:opacity-80 cursor-pointer"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 512 512"
                  >
                    <path d="M256 0C114.6 0 0 114.6 0 256s114.6 256 256 256s256-114.6 256-256S397.4 0 256 0zM256 464c-114.7 0-208-93.31-208-208S141.3 48 256 48s208 93.31 208 208S370.7 464 256 464zM359.5 133.7c-10.11-8.578-25.28-7.297-33.83 2.828L256 218.8L186.3 136.5C177.8 126.4 162.6 125.1 152.5 133.7C142.4 142.2 141.1 157.4 149.7 167.5L224.6 256l-74.88 88.5c-8.562 10.11-7.297 25.27 2.828 33.83C157 382.1 162.5 384 167.1 384c6.812 0 13.59-2.891 18.34-8.5L256 293.2l69.67 82.34C330.4 381.1 337.2 384 344 384c5.469 0 10.98-1.859 15.48-5.672c10.12-8.562 11.39-23.72 2.828-33.83L287.4 256l74.88-88.5C370.9 157.4 369.6 142.2 359.5 133.7z" />
                  </svg>
                </div>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Register;
