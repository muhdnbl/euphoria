import React, { useState } from 'react';
import Legins from "../assets/legins.png";
import Tshirt from "../assets/tshirt.png";
import Blacktshirt from "../assets/tshirt2.png";
import Womentshirt from "../assets/wtshirt.png";
import Rightarrow from "../assets/rightarrow.png";
import Leftarrow from "../assets/leftarrow.png";

const NewArrival = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const products = [
    {
      id: 1,
      title: 'Knitted Joggers',
      image: Legins,
    },
    {
      id: 2,
      title: 'Full Sleeve',
      image: Tshirt,
    },
    {
      id: 3,
      title: 'Active T-Shirts',
      image: Blacktshirt,
    },
    {
      id: 4,
      title: 'Urban Shirts',
      image: Womentshirt,
    }
  ];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? products.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === products.length - 1 ? 0 : prev + 1));
  };

  const getVisibleProducts = () => {
    const visible = [];
    for (let i = 0; i < 4; i++) {
      const index = (currentIndex + i) % products.length;
      visible.push(products[index]);
    }
    return visible;
  };

  const cardStyle = {
    borderRadius: '16px',
    overflow: 'hidden',
    transition: 'transform 0.3s ease',
  };

    const imageStyle = {
    width: '100%',
    height: '260px',
    objectFit: 'cover',
    borderRadius: '12px', // ✅ camelCase, comma added
    };

  const buttonStyle = {
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    border: 'none',
    backgroundColor: 'white',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s ease',
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    zIndex: 10
  };

  const arrowImageStyle = {
    width: '20px',
    height: '20px',
    objectFit: 'contain'
  };

  return (
    <div style={{ padding: '50px 0px', backgroundColor: '#ffffff', }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '40px' }}>
          <div style={{ 
            width: '4px', 
            height: '32px', 
            backgroundColor: '#7c3aed', 
            borderRadius: '4px',
            marginRight: '16px'
          }} />
          <h2 style={{ 
            fontSize: '32px', 
            fontWeight: '700', 
            color: '#1f2937',
            margin: 0
          }}>
            New Arrival
          </h2>
        </div>

        <div style={{ position: 'relative', padding: '0 60px' }}>
          {/* Left Arrow Button */}
          <button
            onClick={handlePrev}
            style={{ ...buttonStyle, left: '0' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#f3f4f6';
              e.currentTarget.style.transform = 'translateY(-50%) scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'white';
              e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
            }}
          >
            <img src={Leftarrow} alt="Previous" style={arrowImageStyle} />
          </button>

          {/* Products Grid */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(4, 1fr)', 
            gap: '24px'
          }}>
            {getVisibleProducts().map((product, idx) => (
              <div 
                key={`${product.id}-${idx}`}
                style={cardStyle}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ padding: '20px', backgroundColor: product.bgColor }}>
                  <img 
                    src={product.image} 
                    alt={product.title}
                    style={imageStyle}
                  />
                </div>
                <div style={{ padding: '20px', textAlign: 'center' }}>
                  <h3
                    style={{
                        fontSize: '18px',
                        fontWeight: 600,
                        color: '#1f2937',
                        textAlign: 'left', // correct property
                    }}
                    >
                    {product.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {/* Right Arrow Button */}
          <button
            onClick={handleNext}
            style={{ ...buttonStyle, right: '0' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#f3f4f6';
              e.currentTarget.style.transform = 'translateY(-50%) scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'white';
              e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
            }}
          >
            <img src={Rightarrow} alt="Next" style={arrowImageStyle} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewArrival;