import { useEffect, useState } from "react";

import axios from "axios";
import { Link, useParams } from "react-router-dom";
import Spinner from "../Spinner/Spinner";

function BrandDetails() {
  const [selectedBrand, setSelectedBrand] = useState(null);
  let { id } = useParams();
  function getSpecificBrand() {
    axios
      .get(`https://ecommerce.routemisr.com/api/v1/brands/${id}`)
      .then(({ data }) => {
        console.log(data?.data);
        setSelectedBrand(data?.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  useEffect(() => {
    getSpecificBrand();
  }, []);
  return (
    <>
      {selectedBrand ? (
        <div className="flex flex-wrap py-12 justify-center items-center">
          <div className="w-full  px-4 py-5">
            <img
              src={selectedBrand.image}
              alt={selectedBrand.name}
              className="w-full h-[400px]"
            />
            <h3 className="text-2xl text-center font-bold mb-4">
              <span className="text-slate-500 ">
                {" "}
                brand name : {selectedBrand.name}
              </span>{" "}
            </h3>
            <Link to={`/brands`}>
              <button className="w-full bg-green-500 text-xl text-white py-2 mt-5 rounded-md cursor-pointer">
                Explore all brands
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

export default BrandDetails;
