import React, { useEffect } from "react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import "./Carousel.css";

const Carousel = ({ children, showArrows = true, perView = 4, spacing = 20 }) => {
  const [sliderRef, instanceRef] = useKeenSlider({
    loop: true,
    mode: "snap",
    slides: {
      perView: perView,
      spacing: spacing,
    },
    breakpoints: {
      "(max-width: 1024px)": {
        slides: { perView: 3, spacing: 15 },
      },
      "(max-width: 768px)": {
        slides: { perView: 2, spacing: 15 },
      },
      "(max-width: 480px)": {
        slides: { perView: 1, spacing: 10 },
      },
    },
  });

  useEffect(() => {
    instanceRef.current?.update();
  }, [children, instanceRef]);

  return (
    <div className="carousel__wrapper">
      <div ref={sliderRef} className="keen-slider">
        {React.Children.map(children, (child) => (
          <div className="keen-slider__slide">
            {child}
          </div>
        ))}
      </div>

      {showArrows && (
        <>
          <button
            type="button"
            className="carousel__arrow carousel__arrow--left"
            onClick={() => instanceRef.current?.prev()}
            aria-label="Previous slide"
          >
            <i className="fa fa-chevron-left"></i>
          </button>

          <button
            type="button"
            className="carousel__arrow carousel__arrow--right"
            onClick={() => instanceRef.current?.next()}
            aria-label="Next slide"
          >
            <i className="fa fa-chevron-right"></i>
          </button>
        </>
      )}
    </div>
  );
};

export default Carousel;