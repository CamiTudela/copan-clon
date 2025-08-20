import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Carousel.css";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";


import slide1 from "../assets/images/carrousel/fotosCarrusel/carrusel1.png";
import slide2 from "../assets/images/carrousel/fotosCarrusel/carrusel2.png";
import slide3 from "../assets/images/carrousel/fotosCarrusel/carrusel3.png";
import slide4 from "../assets/images/carrousel/fotosCarrusel/carrusel4.png";

const Carousel = () => {
  const navigate = useNavigate();
  const slides = [
    {
      image: slide1,
      title: "Tradición Artesanal en Cada Pan",
      subtitle:
        "Desde 1985, creamos productos de panadería con ingredientes de calidad y el amor de siempre.",
      button: "Ver Productos",
      bgColor: "#FFF",
      titleColor: "#853611",
      subtitleColor: "#3B3B3B",
      buttonBg: "#D35E12",
      buttonText: "#FFF",
      mirrored: false,
    },
    {
      image: slide2,
      title: "Tradición Artesanal en Cada Pan",
      subtitle:
        "Desde 1985, creamos productos de panadería con ingredientes de calidad y el amor de siempre.",
      button: "Ver Productos",
      bgColor: "#FFF",
      titleColor: "#853611",
      subtitleColor: "#3B3B3B",
      buttonBg: "#D35E12",
      buttonText: "#FFF",
      mirrored: false,
    },
    {
      image: slide3,
      title: "Tradición Artesanal en Cada Pan",
      subtitle:
        "Desde 1985, creamos productos de panadería con ingredientes de calidad y el amor de siempre.",
      button: "Ver Productos",
      bgColor: "#FFF",
      titleColor: "#853611",
      subtitleColor: "#3B3B3B",
      buttonBg: "#D35E12",
      buttonText: "#FFF",
      mirrored: true, // 👈 espejado
    },
    {
      image: slide4,
      title: "Backaldrin",
      subtitle:
        "Desde 1985, creamos productos de panadería con ingredientes de calidad y el amor de siempre.",
      button: "Ver Productos",
      bgColor: "#D1291C",
      titleColor: "#FFF",
      subtitleColor: "#FFF",
      buttonBg: "#FFF",
      buttonText: "#D1291C",
      mirrored: false, // 👈 espejado
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const goToSlide = (index) => setCurrent(index);

  return (
    <div
      className="carousel-container"
      style={{ backgroundColor: slides[current].bgColor }}
    >
      <div className="carousel-slide">
        {/* Texto a la izquierda */}
        <div className="carousel-text">
          <h1 style={{ color: slides[current].titleColor }}>
            {slides[current].title}
          </h1>
          <p style={{ color: slides[current].subtitleColor }}>
            {slides[current].subtitle}
          </p>
          <button
            style={{
              backgroundColor: slides[current].buttonBg,
              color: slides[current].buttonText,
            }}
            onClick={() => navigate("/productos")}
          >
            {slides[current].button}
          </button>
        </div>

        {/* Imagen a la derecha */}
        <div
          className={`carousel-image ${
            slides[current].mirrored ? "mirrored" : ""
          }`}
        >
          <img src={slides[current].image} alt="slide" />
        </div>
      </div>

      {/* Flechas + dots */}
      <div className="carousel-controls">
        <button className="carousel-arrow left" onClick={prevSlide}>
          &#60;
        </button>

        <div className="dots">
          {slides.map((_, idx) => (
            <div
              key={idx}
              className={`dot ${idx === current ? "active" : ""}`}
              onClick={() => goToSlide(idx)}
            ></div>
          ))}
        </div>

        <button className="carousel-arrow right" onClick={nextSlide}>
          &#62;
        </button>
      </div>
    </div>
  );
};

export default Carousel;
