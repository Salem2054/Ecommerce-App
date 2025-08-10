import { useEffect, useState } from "react";
import sliderImage1 from "../../assets/images/slider-image-1.jpeg";
import sliderImage2 from "../../assets/images/slider-image-2.jpeg";
import sliderImage3 from "../../assets/images/slider-image-3.jpeg";
import groceryBanner1 from "../../assets/images/grocery-banner.png";
import groceryBanner2 from "../../assets/images/grocery-banner-2.jpeg";
import Slider from "react-slick";

function MainSlider() {
  var settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    dots: true,
  };

  useEffect(() => {}, []);
  return (
    <div className="flex flex-wrap py-6">
      <div className="w-3/4  ">
        <Slider {...settings}>
          <img
            src={sliderImage3}
            alt="slider image 3"
            className="w-full h-[400px] "
          />

          <img
            src={groceryBanner1}
            alt="groceryBanner1"
            className="w-full h-[400px] "
          />

          <img
            src={groceryBanner2}
            alt="groceryBanner2"
            className="w-full h-[400px] "
          />
        </Slider>
      </div>
      <div className="w-1/4  ">
        <img
          src={sliderImage1}
          alt="slider-image-1 "
          className="w-full h-[200px]"
        />
        <img
          src={sliderImage2}
          alt="slider-image-2"
          className="w-full h-[200px]"
        />
      </div>
    </div>
  );
}

export default MainSlider;
