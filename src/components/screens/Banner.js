import React, { useState } from "react";
import BannerImg from "../assets/Banner.jpg";
import BannerImg1 from "../assets/Banner1.jpg";
import BannerImg2 from "../assets/Banner2.jpg";

// --- SLIDES DATA ---
const slidesData = [
  {
    category: "T-Shirt / Tops",
    title: "Summer Value Pack",
    tagline: "cool / colorful / comfy",
    image: BannerImg,
  },
  {
    category: "Denim / Jackets",
    title: "Autumn Collection",
    tagline: "warm / stylish / durable",
    image: BannerImg1,
  },
  {
    category: "Accessories",
    title: "Holiday Bling",
    tagline: "sparkle / gift / glam",
    image: BannerImg2,
  },
];

// --- COMPONENT ---
const Banner = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const totalSlides = slidesData.length;

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  const handleDotClick = (index) => setActiveSlide(index);

  const currentSlide = slidesData[activeSlide];

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "816px",
        overflow: "hidden",
      }}
    >
      {/* Background Image Layer */}
      {slidesData.map((slide, index) => (
        <div
          key={index}
          style={{
            backgroundImage: `url(${slide.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            transition: "opacity 0.8s ease-in-out",
            opacity: index === activeSlide ? 1 : 0,
            zIndex: 0,
          }}
        ></div>
      ))}

      {/* Dark overlay for readability */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 1,
        }}
      ></div>

      {/* Content Area */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          color: "white",
          padding: "0 10%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          height: "100%",
          maxWidth: "700px",
        }}
      >
        <p style={{ fontSize: "2.2rem",fontWeight: "400", paddingBottom: "10px" }}>
          {currentSlide.category}
        </p>
        <h1
          style={{
            fontSize: "6rem",
            fontWeight: "600",
            lineHeight: 1.1,
            margin: "0 20px 20px 0",
            maxWidth: "590px",
          }}
        >
          {currentSlide.title}
        </h1>
        <p style={{ fontSize: "2.4rem",fontWeight: "400", marginBottom: "60px", opacity: 0.9 }}>
          {currentSlide.tagline}
        </p>
        <button
          style={{
            backgroundColor: "white",
            color: "black",
            border: "none",
            padding: "22px 72px",
            fontSize: "1rem",
            cursor: "pointer",
            fontWeight: "bold",
            textTransform: "uppercase",
            borderRadius: "6px",
            transition: "0.3s",
            width: "fit-content",
          }}
        >
          Shop Now
        </button>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={handlePrev}
        aria-label="Previous Slide"
        style={{
          position: "absolute",
          top: "50%",
          left: "20px",
          transform: "translateY(-50%)",
          background: "rgba(255, 255, 255, 0.3)",
          border: "none",
          borderRadius: "50%",
          cursor: "pointer",
          zIndex: 3,
          width: "45px",
          height: "45px",
          fontSize: "2rem",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        &#10094;
      </button>

      <button
        onClick={handleNext}
        aria-label="Next Slide"
        style={{
          position: "absolute",
          top: "50%",
          right: "20px",
          transform: "translateY(-50%)",
          background: "rgba(255, 255, 255, 0.3)",
          border: "none",
          borderRadius: "50%",
          cursor: "pointer",
          zIndex: 3,
          width: "45px",
          height: "45px",
          fontSize: "2rem",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        &#10095;
      </button>

      {/* Dots */}
      <div
        style={{
          position: "absolute",
          bottom: "25px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "10px",
          zIndex: 3,
        }}
      >
        {slidesData.map((_, index) => (
          <span
            key={index}
            onClick={() => handleDotClick(index)}
            style={{
              width: index === activeSlide ? "45px" : "30px",
              height: "6px",
              borderRadius: "5px",
              backgroundColor:
                index === activeSlide
                  ? "white"
                  : "rgba(255, 255, 255, 0.5)",
              cursor: "pointer",
              transition: "0.3s",
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Banner;