import React, { useRef, useState, useEffect } from "react";
import icon from "../img/item_icon.svg";
import arrow from "../img/arrow.svg";
import "../styles/items.css";

export default function ItemList() {
  const items = [1, 2, 3, 4, 5, 6];
  const containerRef = useRef(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const child = container.children[index];
    if (!child) return;

    container.scrollTo({
      left: child.offsetLeft,
      behavior: "smooth",
    });

  }, [index]);

  useEffect(() => {
    const onResize = () => {
      const container = containerRef.current;
      if (!container) return;
      const child = container.children[index];
      if (!child) return;
      container.scrollTo({ left: child.offsetLeft, behavior: "auto" });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [index]);

  const next = () => setIndex((i) => Math.min(i + 1, items.length - 1));
  const prev = () => setIndex((i) => Math.max(i - 1, 0));

  return (
    <section className="items">
      <div className="items__grid" ref={containerRef}>
        {items.map((item) => (
          <div key={item} className={`items__card card--${item}`}>
            <div className="card__number">
              <span className="digit">{item}</span>
            </div>
            <div className="card__text">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit
            </div>
            <img src={icon} alt="item-icon" className="item__icon" />
          </div>
        ))}
      </div>

        <div className="first-line"></div>
        <div className="second-line"></div>
        <div className="third-line"></div>
        <div className="fourth-line"></div>
        <div className="fifth-line"></div>

      <div className="mobile-controls">
        <button onClick={prev} aria-label="prev" className="nav-btn" disabled={index === 0}>
            <img src={arrow} alt="prev" />
            loren ipsum
        </button>
        <button onClick={next} aria-label="next" className="nav-btn" disabled={index === items.length - 1}>
            loren ipsum
            <img src={arrow} alt="next" className="nav-btn--next"/>
        </button>
      </div>
    </section>
  );
}


