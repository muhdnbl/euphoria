import React, { useState } from 'react';

// Import images
import starFullImg from "../assets/star_full.png";
import starHalfImg from "../assets/star_half.png";
import starOutlineImg from "../assets/star_outline.png";
import floydMilesImg from "../assets/floyd_miles.png";
import savannahNguyenImg from "../assets/savannah_nguyen.png";
import ronaldRichardsImg from "../assets/ronald_richards.png";
import blackDotImg from "../assets/black_dot.png";
import whiteDotImg from "../assets/white_dot.png";

const Feedback = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const allFeedbacks = [
    // Page 1 - First 3 reviews
    [
      {
        id: 1,
        name: 'Floyd Miles',
        image: floydMilesImg,
        rating: 3.5,
        text: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet. Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.'
      },
      {
        id: 2,
        name: 'Ronald Richards',
        image: ronaldRichardsImg,
        rating: 4,
        text: 'ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.'
      },
      {
        id: 3,
        name: 'Savannah Nguyen',
        image: savannahNguyenImg,
        rating: 3.5,
        text: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet. Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.'
      }
    ],
    // Page 2 - Next 3 reviews (you can add more reviews here)
    [
      {
        id: 1,
        name: 'Floyd Miles',
        image: floydMilesImg,
        rating: 3.5,
        text: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet. Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.'
      },
      {
        id: 2,
        name: 'Ronald Richards',
        image: ronaldRichardsImg,
        rating: 4,
        text: 'ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.'
      },
      {
        id: 3,
        name: 'Savannah Nguyen',
        image: savannahNguyenImg,
        rating: 3.5,
        text: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet. Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.'
      }
    ],
    // Page 3 - Last 3 reviews
    [
      {
        id: 1,
        name: 'Floyd Miles',
        image: floydMilesImg,
        rating: 3.5,
        text: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet. Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.'
      },
      {
        id: 2,
        name: 'Ronald Richards',
        image: ronaldRichardsImg,
        rating: 4,
        text: 'ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.'
      },
      {
        id: 3,
        name: 'Savannah Nguyen',
        image: savannahNguyenImg,
        rating: 3.5,
        text: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet. Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.'
      }
    ]
  ];

  const styles = {
    container: {
      width: '100%',
      padding: '51px 0px 98px',
      backgroundColor: '#FFFFFF'
    },
    wrapper: {
      maxWidth: '1400px',
      margin: '0 auto'
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '40px'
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
    cardsContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '24px',
      marginBottom: '32px',
      opacity: isAnimating ? 0 : 1,
      transform: isAnimating ? 'translateX(50px)' : 'translateX(0)',
      transition: 'opacity 0.4s ease, transform 0.4s ease'
    },
    card: {
      backgroundColor: 'white',
      border: '2px solid #BEBCBD',
      borderRadius: '12px',
      padding: '24px',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease'
    },
    cardHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '20px'
    },
    profileSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px'
    },
    profileImage: {
      width: '60px',
      height: '60px',
      borderRadius: '8px',
      objectFit: 'cover'
    },
    name: {
      fontSize: '20px',
      fontWeight: '600',
      color: '#1F2937',
      margin: 0
    },
    starsContainer: {
      display: 'flex',
      gap: '4px'
    },
    starIcon: {
      width: '24px',
      height: '24px'
    },
    feedbackText: {
      fontSize: '14px',
      lineHeight: '1.6',
      color: '#6B7280',
      margin: 0
    },
    dotsContainer: {
      display: 'flex',
      justifyContent: 'center',
      gap: '8px',
      marginTop: '24px'
    },
    dot: {
      width: '12px',
      height: '12px',
      cursor: 'pointer',
      transition: 'transform 0.2s ease'
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const totalStars = 5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <img 
          key={`full-${i}`} 
          src={starFullImg} 
          alt="Full star" 
          style={styles.starIcon}
        />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <img 
          key="half" 
          src={starHalfImg} 
          alt="Half star" 
          style={styles.starIcon}
        />
      );
    }

    const remainingStars = totalStars - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(
        <img 
          key={`outline-${i}`} 
          src={starOutlineImg} 
          alt="Empty star" 
          style={styles.starIcon}
        />
      );
    }

    return stars;
  };

  const handleMouseEnter = (e) => {
    e.currentTarget.style.transform = 'translateY(-4px)';
    e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.1)';
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = 'none';
  };

  const handleDotMouseEnter = (e) => {
    e.currentTarget.style.transform = 'scale(1.2)';
  };

  const handleDotMouseLeave = (e) => {
    e.currentTarget.style.transform = 'scale(1)';
  };

  const handleDotClick = (pageIndex) => {
    if (pageIndex === currentPage) return;
    
    setIsAnimating(true);
    
    setTimeout(() => {
      setCurrentPage(pageIndex);
      setIsAnimating(false);
    }, 400);
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        <div style={styles.header}>
          <div style={styles.accent}></div>
          <h2 style={styles.title}>Feedback</h2>
        </div>

        <div style={styles.cardsContainer}>
          {allFeedbacks[currentPage].map((feedback) => (
            <div
              key={feedback.id}
              style={styles.card}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <div style={styles.cardHeader}>
                <div style={styles.profileSection}>
                  <img
                    src={feedback.image}
                    alt={feedback.name}
                    style={styles.profileImage}
                  />
                  <h3 style={styles.name}>{feedback.name}</h3>
                </div>
                <div style={styles.starsContainer}>
                  {renderStars(feedback.rating)}
                </div>
              </div>
              <p style={styles.feedbackText}>{feedback.text}</p>
            </div>
          ))}
        </div>

        <div style={styles.dotsContainer}>
          {allFeedbacks.map((_, index) => (
            <img
              key={index}
              src={currentPage === index ? blackDotImg : whiteDotImg}
              alt={currentPage === index ? "Active dot" : "Inactive dot"}
              style={styles.dot}
              onClick={() => handleDotClick(index)}
              onMouseEnter={handleDotMouseEnter}
              onMouseLeave={handleDotMouseLeave}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Feedback;