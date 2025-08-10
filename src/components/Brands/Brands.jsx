import axios from "axios";
import { useEffect, useState } from "react";
import Spinner from "../Spinner/Spinner";
import { href, Link } from "react-router-dom";

function Brands() {
  let [allBrands, setAllBrands] = useState(null);
  function getAllBrands() {
    axios
      .get("https://ecommerce.routemisr.com/api/v1/brands")
      .then(({ data }) => {
        console.log(data?.data);
        setAllBrands(data?.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  useEffect(() => {
    getAllBrands();
  }, []);
  return (
    <>
      {allBrands?.length > 0 ? (
        <>
          <div className="flex flex-wrap gap-y-3">
            <h2 className="text-4xl font-medium text-center w-full text-green-500 py-4">
              Our Brands
            </h2>
            {allBrands?.map((brand) => {
              return (
                <>
                  <div className="w-full md:w-1/3 lg:1/4 xl:w-1/5 ">
                    <div className="product p-3 ">
                      <Link to={`/brands/${brand._id}`}>
                        <img
                          src={brand.image}
                          alt={brand.name}
                          className="w-full"
                        />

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

export default Brands;
