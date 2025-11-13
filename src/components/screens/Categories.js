import React from 'react';
import { ArrowRight } from 'lucide-react';

// Import images
import shirtImg from "../assets/shirt.png";
import printedTshirtImg from "../assets/printedtshirt.png";
import plainTshirtImg from "../assets/planetshirt.png";
import poloTshirtImg from "../assets/polotshirt.png";
import hoodiesImg from "../assets/hoodies.png";
import jeansImg from "../assets/jeans.png";
import activewearImg from "../assets/activware.png";
import boxersImg from "../assets/boxers.png";

const CategoriesForMen = () => {
  const categories = [
    { id: 1, title: 'Shirts', image: shirtImg },
    { id: 2, title: 'Printed T-Shirts', image: printedTshirtImg },
    { id: 3, title: 'Plain T-Shirt', image: plainTshirtImg },
    { id: 4, title: 'Polo T-Shirt', image: poloTshirtImg },
    { id: 5, title: 'Hoodies & Sweatshirt', image: hoodiesImg },
    { id: 6, title: 'Jeans', image: jeansImg },
    { id: 7, title: 'Activewear', image: activewearImg },
    { id: 8, title: 'Boxers', image: boxersImg }
  ];

  const styles = {
    container: {
      width: '100%',
      marginTop: '48px',
      backgroundColor: '#ffffff'
    },
    wrapper: {
      maxWidth: '1400px',
      margin: '0 auto'
    },
    title: {
      fontSize: '36px',
      fontWeight: 'bold',
      color: '#1F2937',
      marginBottom: '32px'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '50px'
    },
    card: {
      backgroundColor: 'white',
      borderRadius: '8px',
      overflow: 'hidden',
      cursor: 'pointer',
      transition: 'box-shadow 0.3s ease'
    },
    imageContainer: {
      position: 'relative',
      overflow: 'hidden'
    },
    image: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      transition: 'transform 0.3s ease'
    },
    cardContent: {
      padding: '16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    textContainer: {
      display: 'flex',
      flexDirection: 'column'
    },
    categoryTitle: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#1F2937'
    },
    exploreText: {
      fontSize: '14px',
      color: '#6B7280',
      marginTop: '4px'
    },
    arrow: {
      color: '#4B5563',
      transition: 'transform 0.3s ease'
    }
  };

  const handleMouseEnter = (e) => {
    const card = e.currentTarget;
    card.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
    const img = card.querySelector('img');
    if (img) img.style.transform = 'scale(1.05)';
    const arrow = card.querySelector('.arrow-icon');
    if (arrow) arrow.style.transform = 'translateX(4px)';
  };

  const handleMouseLeave = (e) => {
    const card = e.currentTarget;
    card.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
    const img = card.querySelector('img');
    if (img) img.style.transform = 'scale(1)';
    const arrow = card.querySelector('.arrow-icon');
    if (arrow) arrow.style.transform = 'translateX(0)';
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        <h2 style={styles.title}>Categories For Men</h2>
        
        <div style={styles.grid}>
          {categories.map((category) => (
            <div 
              key={category.id} 
              style={styles.card}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <div style={styles.imageContainer}>
                <img 
                  src={category.image} 
                  alt={category.title}
                  style={styles.image}
                />
              </div>
              
              <div style={styles.cardContent}>
                <div style={styles.textContainer}>
                  <h3 style={styles.categoryTitle}>{category.title}</h3>
                  <p style={styles.exploreText}>Explore Now!</p>
                </div>
                <ArrowRight className="arrow-icon" size={20} style={styles.arrow} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoriesForMen;