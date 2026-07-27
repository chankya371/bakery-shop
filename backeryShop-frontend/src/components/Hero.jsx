import { useState, useEffect } from "react";
import "../styles/Hero.css";

import hero1 from "../assets/images/hero1.png";
import hero2 from "../assets/images/hero2.png";

function Hero() {
  const slides = [
    {
      image: hero1,
      title: "Freshly Baked Every Morning",
      text: "Delicious Cakes, Pastries & Breads made with love.",
    },
    {
      image: hero2,
      title: "Handcrafted Cakes for Every Occasion",
      text: "Celebrate every moment with our premium cakes.",
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 8000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero">

      {slides.map((slide, index) => (
        <div
          key={index}
          className={`hero-slide ${current === index ? "active" : ""}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        />
      ))}

      <div className="overlay"></div>

      <div className="hero-content" key={current}>
        <span className="hero-tag">Fresh & Delicious</span>

        <h1>{slides[current].title}</h1>

        <p>{slides[current].text}</p>

        <div className="hero-buttons">
          <button className="shop-btn">Order Now</button>
        </div>
      </div>

    </section>
  );
}

export default Hero;