import React from 'react';

// Import images
import levisImg from "../assets/levis.png";
import nikeImg from "../assets/nike.jpg";
import hmImg from "../assets/H&M.jpg";
import pumaImg from "../assets/puma.jpg";
import uspaImg from "../assets/USPA.jpg";

const TopBrandsDeal = () => {
  const brands = [
    { id: 1, name: 'Nike', image: nikeImg },
    { id: 2, name: 'H&M', image: hmImg },
    { id: 3, name: 'Levis', image: levisImg },
    { id: 4, name: 'U.S. POLO ASSN.', image: uspaImg },
    { id: 5, name: 'Puma', image: pumaImg }
  ];

  const styles = {
    container: {
      width: '100%',
      backgroundColor: '#ffffffff',
      marginBottom:'50px'
    },
    wrapper: {
      maxWidth: '1400px',
      margin: '0 auto'
    },
    dealBox: {
      backgroundColor: '#3C4242',
      borderRadius: '16px',
      padding: '58px 32px',
      textAlign: 'center'
    },
    title: {
      fontSize: '50px',
      fontWeight: 'bold',
      color: '#ffffff',
      margin: '0 0 16px 0'
    },
    subtitle: {
      fontSize: '18px',
      color: '#ffffff',
      marginBottom: '40px'
    },
    highlight: {
      color: '#fbbf24',
      fontWeight: 'bold'
    },
    brandsGrid: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '25px',
      flexWrap: 'wrap'
    },
    brandCard: {
      backgroundColor: '#ffffff',
      borderRadius: '12px',
      padding: '24px 32px',
      minWidth: '160px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      cursor: 'pointer',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    },
    brandImage: {
      maxWidth: '100%',
      height: 'auto',
      maxHeight: '50px',
      objectFit: 'contain'
    }
  };

  const handleMouseEnter = (e) => {
    e.currentTarget.style.transform = 'translateY(-4px)';
    e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.15)';
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        <div style={styles.dealBox}>
          <h2 style={styles.title}>Top Brands Deal</h2>
          <p style={styles.subtitle}>
            Up To <span style={styles.highlight}>60%</span> off on brands
          </p>
          
          <div style={styles.brandsGrid}>
            {brands.map((brand) => (
              <div 
                key={brand.id}
                style={styles.brandCard}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <img 
                  src={brand.image} 
                  alt={brand.name}
                  style={styles.brandImage}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBrandsDeal;