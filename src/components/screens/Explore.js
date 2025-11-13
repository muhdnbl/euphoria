import React from "react";
import BannerImg1 from "../assets/Banner1.jpg";
import BannerImg2 from "../assets/Banner2.jpg";

const DualBanner = () => {
  const styles = {
    container: {
      width: "100%",
      padding: "80px 16px 10px",
      boxSizing: "border-box",
    },
    bannerWrapper: {
      display: "flex",
      flexWrap: "wrap",
      gap: "16px",
      justifyContent: "space-between",
      maxWidth: "1400px",
      margin: "0 auto",
    },
    bannerSection: {
      flex: "1 1 100%",
      borderRadius: "10px",
      overflow: "hidden",
      position: "relative",
      minHeight: "300px",
      color: "white",
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "flex-start",
      backgroundPosition: "center",
      backgroundSize: "cover",
      backgroundRepeat: "no-repeat",
    },
    overlay: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 1,
    },
    contentWrapper: {
      position: "relative",
      zIndex: 2,
      padding: "32px 24px",
    },
    smallText: {
      fontSize: "1rem",
      fontWeight: "600",
      marginBottom: "8px",
      letterSpacing: "0.5px",
    },
    mainTitle: {
      fontSize: "1.8rem",
      fontWeight: "bold",
      marginBottom: "12px",
      lineHeight: "1.2",
      maxWidth: "100%",
    },
    discount: {
      fontSize: "0.9rem",
      fontWeight: "600",
      marginBottom: "28px",
      letterSpacing: "0.5px",
    },
    exploreButton: {
      fontSize: "1rem",
      fontWeight: "600",
      color: "white",
      textDecoration: "underline",
      cursor: "pointer",
      background: "none",
      border: "none",
      padding: "0",
      letterSpacing: "0.5px",
      transition: "opacity 0.3s ease",
    },
  };

  const mediaStyles = `
    @media (min-width: 480px) {
      .banner-container {
        padding: 90px 20px 10px !important;
      }

      .banner-section {
        min-height: 320px !important;
        border-radius: 11px !important;
      }

      .content-wrapper {
        padding: 36px 28px !important;
      }

      .small-text {
        font-size: 1.1rem !important;
        margin-bottom: 9px !important;
      }

      .main-title {
        font-size: 2rem !important;
        margin-bottom: 13px !important;
      }

      .discount {
        font-size: 0.95rem !important;
        margin-bottom: 32px !important;
      }

      .explore-button {
        font-size: 1.1rem !important;
      }
    }

    @media (min-width: 640px) {
      .banner-container {
        padding: 100px 24px 10px !important;
      }

      .banner-wrapper {
        gap: 20px !important;
      }

      .banner-section {
        min-height: 340px !important;
      }

      .content-wrapper {
        padding: 40px 35px !important;
      }

      .small-text {
        font-size: 1.2rem !important;
        margin-bottom: 10px !important;
        letter-spacing: 0.8px !important;
      }

      .main-title {
        font-size: 2.3rem !important;
        line-height: 1.15 !important;
        max-width: 350px !important;
      }

      .discount {
        font-size: 1rem !important;
        margin-bottom: 38px !important;
        letter-spacing: 0.8px !important;
      }

      .explore-button {
        font-size: 1.2rem !important;
        letter-spacing: 0.8px !important;
      }
    }

    @media (min-width: 768px) {
      .banner-container {
        padding: 120px 32px 10px !important;
      }

      .banner-wrapper {
        gap: 20px !important;
      }

      .banner-section {
        flex: 1 1 calc(50% - 10px) !important;
        min-height: 360px !important;
        border-radius: 12px !important;
      }

      .content-wrapper {
        padding: 44px 40px !important;
      }

      .small-text {
        font-size: 1.3rem !important;
        letter-spacing: 1px !important;
      }

      .main-title {
        font-size: 2.5rem !important;
        margin-bottom: 14px !important;
        max-width: 380px !important;
      }

      .discount {
        margin-bottom: 40px !important;
      }

      .explore-button {
        font-size: 1.25rem !important;
        letter-spacing: 1px !important;
      }
    }

    @media (min-width: 1024px) {
      .banner-container {
        padding: 140px 40px 10px !important;
      }

      .banner-wrapper {
        gap: 24px !important;
      }

      .banner-section {
        flex: 1 1 45% !important;
        min-height: 380px !important;
        background-position: center top -20px !important;
        background-position-x: -20px !important;
        background-size: 138% !important;
      }

      .content-wrapper {
        padding: 50px 50px 30px !important;
      }

      .small-text {
        font-size: 1.4rem !important;
      }

      .main-title {
        font-size: 3rem !important;
        margin-bottom: 15px !important;
        line-height: 1.1 !important;
        max-width: 440px !important;
      }

      .discount {
        margin-bottom: 45px !important;
      }

      .explore-button {
        font-size: 1.3rem !important;
      }
    }

    @media (min-width: 1280px) {
      .banner-container {
        padding: 148px 40px 10px !important;
      }
    }

    /* Hover effects */
    .explore-button:hover {
      opacity: 0.8;
    }

    .banner-section {
      transition: transform 0.3s ease;
    }

    @media (hover: hover) {
      .banner-section:hover {
        transform: scale(1.01);
      }
    }

    /* Touch device optimizations */
    @media (hover: none) {
      .banner-section:active {
        transform: scale(0.99);
      }
    }

    /* Adjust background for mobile */
    @media (max-width: 767px) {
      .banner-section {
        background-position: center center !important;
        background-size: cover !important;
      }
    }
  `;

  return (
    <>
      <style>{mediaStyles}</style>
      <div style={styles.container} className="banner-container">
        <div style={styles.bannerWrapper} className="banner-wrapper">
          {/* Left Banner */}
          <div
            style={{
              ...styles.bannerSection,
              backgroundImage: `url(${BannerImg2})`,
            }}
            className="banner-section"
          >
            <div style={styles.overlay}></div>
            <div style={styles.contentWrapper} className="content-wrapper">
              <p style={styles.smallText} className="small-text">
                Low Price
              </p>
              <h2 style={styles.mainTitle} className="main-title">
                High Coziness
              </h2>
              <p style={styles.discount} className="discount">
                UPTO 50% OFF
              </p>
              <button
                style={styles.exploreButton}
                className="explore-button"
                onClick={() => console.log("Explore High Coziness items")}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
              >
                Explore Items
              </button>
            </div>
          </div>

          {/* Right Banner */}
          <div
            style={{
              ...styles.bannerSection,
              backgroundImage: `url(${BannerImg1})`,
            }}
            className="banner-section"
          >
            <div style={styles.overlay}></div>
            <div style={styles.contentWrapper} className="content-wrapper">
              <p style={styles.smallText} className="small-text">
                Beyoung Presents
              </p>
              <h2 style={styles.mainTitle} className="main-title">
                Breezy Summer Style
              </h2>
              <p style={styles.discount} className="discount">
                UPTO 50% OFF
              </p>
              <button
                style={styles.exploreButton}
                className="explore-button"
                onClick={() => console.log("Explore Breezy Summer items")}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
              >
                Explore Items
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DualBanner;