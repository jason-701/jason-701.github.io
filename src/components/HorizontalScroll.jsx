import React, { useRef, useState, useEffect, useCallback } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "./horizontalscroll.css";

const ImageCarousel = ({ images, alt }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="horizontalscroll-img image-carousel">
      <img
        src={images[currentImageIndex]}
        alt={alt || "carousel image"}
        loading="lazy"
        decoding="async"
      />
      {images.length > 1 && (
        <>
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={prevImage}
            aria-label="Previous image"
          >
            <FiChevronLeft />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={nextImage}
            aria-label="Next image"
          >
            <FiChevronRight />
          </button>
          <div className="carousel-indicators">
            {images.map((_, index) => (
              <button
                key={index}
                className={`indicator ${
                  index === currentImageIndex ? "active" : ""
                }`}
                onClick={() => setCurrentImageIndex(index)}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const getScrollAmount = (container) => {
  const firstCard = container.querySelector(".box");
  if (!firstCard) return container.clientWidth;

  const content = container.querySelector(".scroll-content");
  const gap = content
    ? parseFloat(getComputedStyle(content).columnGap) || 0
    : 0;
  return firstCard.getBoundingClientRect().width + gap;
};

const HorizontalScroll = ({ items }) => {
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Check scroll position to show/hide arrows
  const checkScrollPosition = useCallback(() => {
    const container = scrollContainerRef.current;
    if (container) {
      const maxScrollLeft = container.scrollWidth - container.clientWidth;
      setCanScrollLeft(container.scrollLeft > 1);
      setCanScrollRight(container.scrollLeft < maxScrollLeft - 1);
      setScrollProgress(
        maxScrollLeft > 0
          ? Math.min(1, Math.max(0, container.scrollLeft / maxScrollLeft))
          : 0,
      );
    }
  }, []);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      checkScrollPosition();
      container.addEventListener("scroll", checkScrollPosition);
      window.addEventListener("resize", checkScrollPosition);
      return () => {
        container.removeEventListener("scroll", checkScrollPosition);
        window.removeEventListener("resize", checkScrollPosition);
      };
    }
  }, [checkScrollPosition]);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || typeof ResizeObserver === "undefined") return undefined;

    const resizeObserver = new ResizeObserver(checkScrollPosition);
    resizeObserver.observe(container);
    if (container.firstElementChild) {
      resizeObserver.observe(container.firstElementChild);
    }

    return () => resizeObserver.disconnect();
  }, [checkScrollPosition]);

  const scrollLeft = () => {
    const container = scrollContainerRef.current;
    if (container) {
      const scrollAmount = getScrollAmount(container);
      container.scrollBy({
        left: -scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    const container = scrollContainerRef.current;
    if (container) {
      const scrollAmount = getScrollAmount(container);
      container.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="horizontal-scroll-section">
      <div className="scroll-guide">
        <span>Scroll to explore</span>
        <div
          className="scroll-progress"
          role="progressbar"
          aria-label="About cards scroll progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(scrollProgress * 100)}
        >
          <span style={{ width: `${scrollProgress * 100}%` }} />
        </div>
      </div>
      <div className="horizontal-scroll-wrapper">
        {canScrollLeft && (
          <button
            className="scroll-arrow scroll-arrow-left"
            onClick={scrollLeft}
            aria-label="Scroll left"
          >
            <FiChevronLeft />
          </button>
        )}
        <div
          className="horizontal-scroll-container"
          ref={scrollContainerRef}
          role="region"
          aria-label="About me cards. Use the arrows or scroll horizontally to explore."
          tabIndex={0}
        >
          <div className="scroll-content">
            {items.map((item, index) => (
              <div
                key={index}
                className="box"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <div className="horizontalscroll-container-carousel">
                  {item.images && item.images.length > 0 ? (
                    <ImageCarousel images={item.images} alt={item.alt} />
                  ) : null}
                  {item.content}
                </div>
              </div>
            ))}
          </div>
        </div>
        {canScrollRight && (
          <button
            className="scroll-arrow scroll-arrow-right"
            onClick={scrollRight}
            aria-label="Scroll right"
          >
            <FiChevronRight />
          </button>
        )}
      </div>
    </div>
  );
};

export default HorizontalScroll;
