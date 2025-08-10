import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Spinner from "../Spinner/Spinner";

function CategoryDetails() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  let { id } = useParams();

  function getSpecificCategory() {
    axios
      .get(`https://ecommerce.routemisr.com/api/v1/categories/${id}`)
      .then(({ data }) => {
        console.log(data?.data);
        setSelectedCategory(data?.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }
  useEffect(() => {
    getSpecificCategory();
  }, []);
  return (
    <>
      {selectedCategory ? (
        <div className="flex flex-wrap py-12 justify-center items-center">
          <div className="w-full  px-4 py-5">
            <img
              src={selectedCategory.image}
              alt={selectedCategory.name}
              className="w-full h-[400px]"
            />
            <h3 className="text-2xl text-center font-bold py-3">
              <span className="text-slate-500 ">
                {" "}
                Category name : {selectedCategory.name}
              </span>{" "}
            </h3>
            <Link to={`/categories`}>
              <button className="w-full bg-green-500 text-xl text-white py-2 mt-5 rounded-md cursor-pointer">
                Explore all Categories
              </button>
            </Link>
          </div>
        </div>
      ) : (
        <Spinner />
      )}
    </>
  );
}

export default CategoryDetails;
