import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Import images
import blackSweatshirtImg from "../assets/blacksweatshirt.png";
import blackShortsImg from "../assets/blackshorts.png";
import lavenderHoodiesImg from "../assets/lavenderhoodies.png";
import linePatternImg from "../assets/linepattern.png";

const InTheLimelight = () => {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState({});

  const products = [
    { 
      id: 1, 
      name: 'Black Sweatshirt with ....', 
      brand: "Jhanvi's Brand",
      price: '$123.00', 
      image: blackSweatshirtImg,
      link: '/product/1' // Add link for each product
    },
    { 
      id: 2, 
      name: 'line Pattern Black H...', 
      brand: "AS's Brand",
      price: '$37.00', 
      image: linePatternImg,
      link: '/product/2'
    },
    { 
      id: 3, 
      name: 'Black Shorts', 
      brand: "MM's Brand",
      price: '$37.00', 
      image: blackShortsImg,
      link: '/product/3'
    },
    { 
      id: 4, 
      name: 'Levender Hoodie with ....', 
      brand: "Nike's Brand",
      price: '$119.00', 
      image: lavenderHoodiesImg,
      link: '/product/4'
    }
  ];

  const styles = {
    container: {
      width: '100%',
      padding: '51px 0px',
      backgroundColor: '#FFFFFF'
    },
    wrapper: {
      maxWidth: '1400px',
      margin: '0 auto'
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      gap: '36px',
      marginBottom: '32px'
    },
    accent: {
      width: '6px',
      height: '40px',
      backgroundColor: '#8B5CF6',
      borderRadius: '3px'
    },
    title: {
      fontSize: '36px',
      fontWeight: 'bold',
      color: '#1F2937',
      margin: 0
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '36px'
    },
    card: {
      backgroundColor: 'white',
      borderRadius: '12px',
      overflow: 'hidden',
      cursor: 'pointer',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease'
    },
    imageContainer: {
      position: 'relative',
      height: '441px',
      width: '100%',
      overflow: 'hidden',
      borderRadius: '12px'
    },
    image: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      transition: 'transform 0.3s ease'
    },
    favoriteButton: {
      position: 'absolute',
      top: '16px',
      right: '16px',
      width: '40px',
      height: '40px',
      backgroundColor: 'white',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      border: 'none',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      transition: 'transform 0.2s ease',
      zIndex: 10
    },
    heartIcon: {
      width: '20px',
      height: '20px',
      fill: '#D1D5DB',
      stroke: '#9CA3AF',
      strokeWidth: '2'
    },
    heartIconActive: {
      width: '20px',
      height: '20px',
      fill: '#EF4444',
      stroke: '#EF4444',
      strokeWidth: '2'
    },
    cardContent: {
      padding: '36px 12px 16px'
    },
    productInfo: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start'
    },
    textContainer: {
      flex: 1
    },
    productName: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#1F2937',
      margin: '0 0 4px 0'
    },
    brandName: {
      fontSize: '14px',
      color: '#6B7280',
      margin: 0
    },
    price: {
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#1F2937',
      margin: 0,
      backgroundColor: '#F6F6F6',
      padding: '12px 12px',
      borderRadius: '8px'
    }
  };

  const toggleFavorite = (e, productId) => {
    e.stopPropagation(); // Prevent card click when clicking heart
    setFavorites(prev => ({
      ...prev,
      [productId]: !prev[productId]
    }));
  };

  const handleProductClick = (link) => {
    navigate(link);
  };

  const handleMouseEnter = (e) => {
    const card = e.currentTarget;
    card.style.transform = 'translateY(-4px)';
    card.style.boxShadow = '0 12px 24px rgba(0,0,0,0.1)';
    const img = card.querySelector('.product-image');
    if (img) img.style.transform = 'scale(1.05)';
  };

  const handleMouseLeave = (e) => {
    const card = e.currentTarget;
    card.style.transform = 'translateY(0)';
    card.style.boxShadow = 'none';
    const img = card.querySelector('.product-image');
    if (img) img.style.transform = 'scale(1)';
  };

  const handleFavoriteMouseEnter = (e) => {
    e.currentTarget.style.transform = 'scale(1.1)';
  };

  const handleFavoriteMouseLeave = (e) => {
    e.currentTarget.style.transform = 'scale(1)';
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        <div style={styles.header}>
          <div style={styles.accent}></div>
          <h2 style={styles.title}>In The Limelight</h2>
        </div>
        
        <div style={styles.grid}>
          {products.map((product) => (
            <div 
              key={product.id} 
              style={styles.card}
              onClick={() => handleProductClick(product.link)}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <div style={styles.imageContainer}>
                <img 
                  src={product.image} 
                  alt={product.name}
                  style={styles.image}
                  className="product-image"
                />
                <button 
                  style={styles.favoriteButton}
                  onClick={(e) => toggleFavorite(e, product.id)}
                  onMouseEnter={handleFavoriteMouseEnter}
                  onMouseLeave={handleFavoriteMouseLeave}
                >
                  <svg 
                    viewBox="0 0 24 24" 
                    style={favorites[product.id] ? styles.heartIconActive : styles.heartIcon}
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>
              </div>
              
              <div style={styles.cardContent}>
                <div style={styles.productInfo}>
                  <div style={styles.textContainer}>
                    <h3 style={styles.productName}>{product.name}</h3>
                    <p style={styles.brandName}>{product.brand}</p>
                  </div>
                  <p style={styles.price}>{product.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InTheLimelight;