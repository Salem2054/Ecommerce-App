import axios from "axios";
import { useEffect, useState } from "react";
import Slider from "react-slick";

function CategSlider() {
  const [allCategories, setAllCategories] = useState(null);
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 8,
    slidesToScroll: 3,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 8,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 900,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 2,
          infinite: true,
          dots: true,
        },
      },

      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  function getAllCategories() {
    axios
      .get("https://ecommerce.routemisr.com/api/v1/categories")
      .then(({ data }) => {
        console.log(data);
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
    <div className="my-3">
      <h1 className="text-2xl text-green-600 font-medium my-3">
        shop Categories
      </h1>
      <Slider {...settings}>
        {allCategories?.map((category) => {
          return (
            <>
              <div className="mx-1">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-[200px] w-full "
                />
              </div>
            </>
          );
        })}
      </Slider>
    </div>
  );
}

export default CategSlider;
