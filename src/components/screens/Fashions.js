import React from 'react';
import Leaf from "../assets/leaf.png";
import Persons from "../assets/persons.png";

const EverydayFashion = () => {
  const containerStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    borderRadius: '14px',
    overflow: 'hidden',
    maxWidth: '1400px',
    margin: 'auto',
    marginBottom:'100px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
    minHeight:'639px'
  };

  const leftSectionStyle = {
    backgroundImage: `url(${Leaf})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundBlendMode: 'overlay',
    padding: '80px 60px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    position: 'relative',
  };

  const overlayStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 1,
  };

  const contentStyle = {
    position: 'relative',
    zIndex: 2,
  };

  const headingStyle = {
    fontSize: '36px',
    fontWeight: '800',
    color: '#ffffff',
    lineHeight: '1.8',
    marginBottom: '24px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  };

  const descriptionStyle = {
    fontSize: '24px',
    color: '#e5e5e5',
    lineHeight: '1.',
    marginBottom: '40px',
    maxWidth: '550px',
  };

  const buttonStyle = {
    backgroundColor: '#ffffff',
    color: '#1a1a1a',
    border: 'none',
    padding: '16px 40px',
    fontSize: '16px',
    fontWeight: '600',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'inline-block',
    width: 'fit-content',
  };

  const rightSectionStyle = {
    backgroundImage: `url(${Persons})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundColor: '#d4a574',
    minHeight: '500px',
  };

  return (
    <div style={{ padding: '0 40px' }}>
      <div style={containerStyle}>
        {/* Left Section - Text Content */}
        <div style={leftSectionStyle}>
          <div style={overlayStyle}></div>
          <div style={contentStyle}>
            <h1 style={headingStyle}>
              WE MADE YOUR EVERYDAY<br />FASHION BETTER!
            </h1>
            <p style={descriptionStyle}>
              In our journey to improve everyday fashion, euphoria presents EVERYDAY wear range - Comfortable & Affordable fashion 24/7
            </p>
            <button
              style={buttonStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#f0f0f0';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#ffffff';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              Shop Now
            </button>
          </div>
        </div>

        {/* Right Section - Image */}
        <div style={rightSectionStyle}></div>
      </div>
    </div>
  );
};

export default EverydayFashion;