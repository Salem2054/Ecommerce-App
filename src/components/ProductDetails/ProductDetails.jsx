import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Spinner from "../Spinner/Spinner";
import Slider from "react-slick";

function ProductDetails() {
  const [productDetails, setProductDetails] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState(null);
  let { id, category } = useParams();
  var settings = {
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
    cssEase: "linear",
  };

  function getProductDetails() {
    axios
      .get(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
      .then(({ data }) => {
        setProductDetails(data?.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  function getAllProducts() {
    // API call to get recent products
    axios
      .get("https://ecommerce.routemisr.com/api/v1/products")
      .then(({ data }) => {
        let relatedProducts = data?.data.filter((product) => {
          return product.category.name == category;
        });
        setRelatedProducts(relatedProducts);
      })
      .catch((error) => {
        console.error(error);
      });
  }
  useEffect(() => {
    getProductDetails();
    getAllProducts();
  }, [id]);
  return (
    <>
      {productDetails ? (
        <div className="flex flex-wrap py-12 justify-center items-center">
          <div className="w-full md:w-1/4 ">
            <div className="slider-container">
              <Slider {...settings}>
                {productDetails.images.map((imgSrc) => {
                  return (
                    <div>
                      <img
                        src={imgSrc}
                        alt={productDetails?.title}
                        className="w-full  "
                      />
                    </div>
                  );
                })}
              </Slider>
            </div>
          </div>
          <div className="w-full md:w-3/4 px-4 py-5">
            <h3 className="text-2xl font-bold mb-4">{productDetails?.title}</h3>
            <p className="text-slate-500 my-2">{productDetails?.description}</p>
            <p className="text-xl text-green-600 ">
              {productDetails?.category?.name}
            </p>
            <div className="flex justify-between my-6">
              <p>
                <span className="text-xl font-medium">
                  {productDetails?.price}
                </span>{" "}
                Egp
              </p>
              <span>
                <i className="fas fa-star text-yellow-300"></i>
                {productDetails?.ratingsAverage}
              </span>
            </div>
            <button className="w-full bg-green-500 text-xl text-white py-2 mt-5 rounded-md cursor-pointer">
              Add to cart
            </button>
          </div>
        </div>
      ) : (
        <Spinner />
      )}

      <div className="my-6">
        <h2 className="text-2xl text-green-600 font-medium">
          Related Products
        </h2>
        <div className="flex flex-wrap">
          {relatedProducts?.map((product) => {
            return (
              <div className="w-full md:w-1/3 lg:1/4 xl:w-1/5 ">
                <div className="product p-3 ">
                  <Link
                    to={`/productDetails/${product.id}/${product.category.name}`}
                  >
                    <img
                      src={product.imageCover}
                      alt={product.title}
                      className="w-full"
                    />
                    <span className="text-green-600">
                      {product.category.name}
                    </span>
                    <h3 className="text-xl font-bold">
                      {product.title.split(" ").slice(0, 2).join(" ")}
                    </h3>
                    <div className="flex justify-between">
                      <span>{product.price} Egp </span>
                      <span>
                        <i className="fas fa-star text-yellow-300"></i>
                        {product.ratingsAverage}
                      </span>
                    </div>
                  </Link>

                  <button className="w-full bg-green-500 text-xl text-white py-2 mt-5 rounded-md cursor-pointer">
                    Add to cart
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default ProductDetails;
