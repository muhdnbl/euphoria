import React from 'react';
import { ArrowRight } from 'lucide-react';

// Import images
import sweetshirtImg from "../assets/sweetshirt.png";
import coatsImg from "../assets/coats.png";
import teesImg from "../assets/tees.png";
import boxersImg from "../assets/boxxers.png";

const CategoriesForWomen = () => {
  const categories = [
    { id: 1, title: 'Hoodies & Sweatshirt', image: sweetshirtImg },
    { id: 2, title: 'Coats & Parkas', image: coatsImg },
    { id: 3, title: 'Tees & T-Shirt', image: teesImg },
    { id: 4, title: 'Boxers', image: boxersImg }
  ];

  const styles = {
    container: {
      width: '100%',
      backgroundColor: '#FFFFFF',
      margin:'100px 0px'
    },
    wrapper: {
      maxWidth: '1400px',
      margin: '0 auto'
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '32px'
    },
    accent: {
      width: '6px',
      height: '40px',
      backgroundColor: '#846fb6ff',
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
      gap: '50px'
    },
    card: {
      backgroundColor: 'white',
      borderRadius: '12px',
      overflow: 'hidden',
      cursor: 'pointer',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    },
    imageContainer: {
      position: 'relative',
      overflow: 'hidden',
      borderRadius: '12px'
    },
    image: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      transition: 'transform 0.3s ease'
    },
    cardContent: {
      padding: '20px',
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
      color: '#1F2937',
      margin: 0
    },
    exploreText: {
      fontSize: '14px',
      color: '#6B7280',
      marginTop: '28px',
      margin: 0
    },
    arrow: {
      color: '#6B7280',
      transition: 'transform 0.3s ease'
    }
  };

  const handleMouseEnter = (e) => {
    const card = e.currentTarget;
    card.style.transform = 'translateY(-4px)';
    card.style.boxShadow = '0 12px 24px rgba(0,0,0,0.1)';
    const img = card.querySelector('img');
    if (img) img.style.transform = 'scale(1.05)';
    const arrow = card.querySelector('.arrow-icon');
    if (arrow) arrow.style.transform = 'translateX(4px)';
  };

  const handleMouseLeave = (e) => {
    const card = e.currentTarget;
    card.style.transform = 'translateY(0)';
    card.style.boxShadow = 'none';
    const img = card.querySelector('img');
    if (img) img.style.transform = 'scale(1)';
    const arrow = card.querySelector('.arrow-icon');
    if (arrow) arrow.style.transform = 'translateX(0)';
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        <div style={styles.header}>
          <div style={styles.accent}></div>
          <h2 style={styles.title}>Categories For Women</h2>
        </div>
        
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

export default CategoriesForWomen;