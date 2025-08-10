import axios from "axios";
import { useEffect, useState } from "react";
import Spinner from "../Spinner/Spinner";
import { Link } from "react-router-dom";

function Categories() {
  const [allCategories, setAllCategories] = useState(null);

  function getAllCategories() {
    axios
      .get("https://ecommerce.routemisr.com/api/v1/categories")
      .then(({ data }) => {
        setAllCategories(data?.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  useEffect(() => {
    getAllCategories();
  }, []);
  return (
    <>
      {allCategories?.length > 0 ? (
        <>
          <div className="flex flex-wrap gap-y-3">
            <h2 className="text-4xl font-medium text-center w-full text-green-500 py-4">
              Our Categories
            </h2>
            {allCategories?.map((category) => {
              return (
                <>
                  <div className="w-full md:w-1/3 lg:1/4 xl:w-1/5 ">
                    <div className="product p-3 ">
                      <Link to={`/categories/${category._id}`}>
                        <img
                          src={category.image}
                          alt={category.name}
                          className="w-full h-[400px]"
                        />
                        <h3 className="text-2xl py-3 font-bold">
                          {" "}
                          {category.name} Category
                        </h3>

                        <button className="w-full bg-green-500 text-xl text-white py-2 mt-5 rounded-md cursor-pointer font-medium">
                          learn more
                        </button>
                      </Link>
                    </div>
                  </div>
                </>
              );
            })}
          </div>
        </>
      ) : (
        <Spinner />
      )}
    </>
  );
}

export default Categories;
