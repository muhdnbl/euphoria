import React, { useState } from 'react';

// Import images
import downImg from "../assets/down.png";
import facebookImg from "../assets/facebook.png";
import linkedinImg from "../assets/in.png";
import instagramImg from "../assets/instagram.png";
import twitterImg from "../assets/twitter.png";
import playstoreImg from "../assets/playstore.png";
import appstoreImg from "../assets/appstore.png";

const Footer = () => {
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);

  const styles = {
    footer: {
      backgroundColor: '#3f4347',
      color: '#ffffff',
      padding: '48px 16px 24px'
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto'
    },
    topSection: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '40px',
      marginBottom: '40px'
    },
    '@media (maxWidth: 768px)': {
      gridTemplateColumns: '1fr'
    },
    column: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      width: '27  0px'
    },
    columnTitle: {
      fontSize: '20px',
      fontWeight: 'bold',
      marginBottom: '8px',
      color: '#ffffff'
    },
    link: {
      fontSize: '14px',
      color: '#d1d5db',
      cursor: 'pointer',
      transition: 'color 0.2s ease',
      textDecoration: 'none'
    },
    bottomRow: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '40px',
      flexWrap: 'wrap',
      gap: '20px'
    },
    socialIcons: {
      display: 'flex',
      gap: '12px'
    },
    socialIcon: {
      width: '40px',
      height: '40px',
      backgroundColor: '#ffffff',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease'
    },
    socialIconImg: {
      width: '20px',
      height: '20px',
      objectFit: 'contain'
    },
    appSection: {
      textAlign: 'right'
    },
    appTitle: {
      fontSize: '32px',
      fontWeight: 'bold',
      marginBottom: '16px',
      color: '#ffffff',
      textAlign: 'right'
    },
    appButtons: {
      display: 'flex',
      gap: '16px',
      flexWrap: 'wrap'
    },
    appButton: {
      cursor: 'pointer',
      transition: 'transform 0.2s ease'
    },
    appButtonImg: {
      height: '50px',
      objectFit: 'contain'
    },
    divider: {
      height: '1px',
      backgroundColor: '#6b7280',
      margin: '32px 0'
    },
    categoriesSection: {
      borderTop: '1px solid #6b7280',
      borderBottom: '1px solid #6b7280',
      paddingTop: '24px',
      paddingBottom: '24px',
      marginBottom: '24px'
    },
    categoriesHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      cursor: 'pointer',
      padding: '12px 0'
    },
    categoriesTitle: {
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#ffffff',
      margin: 0
    },
    downArrow: {
      width: '24px',
      height: '24px',
      transition: 'transform 0.3s ease',
      transform: isCategoriesOpen ? 'rotate(180deg)' : 'rotate(0deg)'
    },
    categoriesContent: {
      maxHeight: isCategoriesOpen ? '500px' : '0',
      overflow: 'hidden',
      transition: 'max-height 0.3s ease',
      paddingTop: isCategoriesOpen ? '16px' : '0'
    },
    copyright: {
      textAlign: 'center',
      fontSize: '14px',
      color: '#d1d5db',
      paddingTop: '24px'
    }
  };

  const handleLinkMouseEnter = (e) => {
    e.currentTarget.style.color = '#ffffff';
  };

  const handleLinkMouseLeave = (e) => {
    e.currentTarget.style.color = '#d1d5db';
  };

  const handleSocialMouseEnter = (e) => {
    e.currentTarget.style.transform = 'scale(1.1)';
    e.currentTarget.style.boxShadow = '0 4px 12px rgba(255,255,255,0.2)';
  };

  const handleSocialMouseLeave = (e) => {
    e.currentTarget.style.transform = 'scale(1)';
    e.currentTarget.style.boxShadow = 'none';
  };

  const handleAppButtonMouseEnter = (e) => {
    e.currentTarget.style.transform = 'scale(1.05)';
  };

  const handleAppButtonMouseLeave = (e) => {
    e.currentTarget.style.transform = 'scale(1)';
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.topSection}>
          {/* Need Help */}
          <div style={styles.column}>
            <h3 style={styles.columnTitle}>Need Help</h3>
            <a 
              href="#contact"
              style={styles.link}
              onMouseEnter={handleLinkMouseEnter}
              onMouseLeave={handleLinkMouseLeave}
            >
              Contact Us
            </a>
            <a 
              href="#track-order"
              style={styles.link}
              onMouseEnter={handleLinkMouseEnter}
              onMouseLeave={handleLinkMouseLeave}
            >
              Track Order
            </a>
            <a 
              href="#returns"
              style={styles.link}
              onMouseEnter={handleLinkMouseEnter}
              onMouseLeave={handleLinkMouseLeave}
            >
              Returns & Refunds
            </a>
            <a 
              href="#faq"
              style={styles.link}
              onMouseEnter={handleLinkMouseEnter}
              onMouseLeave={handleLinkMouseLeave}
            >
              FAQ's
            </a>
            <a 
              href="#career"
              style={styles.link}
              onMouseEnter={handleLinkMouseEnter}
              onMouseLeave={handleLinkMouseLeave}
            >
              Career
            </a>
          </div>

          {/* Company */}
          <div style={styles.column}>
            <h3 style={styles.columnTitle}>Company</h3>
            <a 
              href="#about"
              style={styles.link}
              onMouseEnter={handleLinkMouseEnter}
              onMouseLeave={handleLinkMouseLeave}
            >
              About Us
            </a>
            <a 
              href="#blog"
              style={styles.link}
              onMouseEnter={handleLinkMouseEnter}
              onMouseLeave={handleLinkMouseLeave}
            >
              euphoria Blog
            </a>
            <a 
              href="#euphoriastan"
              style={styles.link}
              onMouseEnter={handleLinkMouseEnter}
              onMouseLeave={handleLinkMouseLeave}
            >
              euphoriastan
            </a>
            <a 
              href="#collaboration"
              style={styles.link}
              onMouseEnter={handleLinkMouseEnter}
              onMouseLeave={handleLinkMouseLeave}
            >
              Collaboration
            </a>
            <a 
              href="#media"
              style={styles.link}
              onMouseEnter={handleLinkMouseEnter}
              onMouseLeave={handleLinkMouseLeave}
            >
              Media
            </a>
          </div>

          {/* More Info */}
          <div style={styles.column}>
            <h3 style={styles.columnTitle}>More Info</h3>
            <a 
              href="#terms"
              style={styles.link}
              onMouseEnter={handleLinkMouseEnter}
              onMouseLeave={handleLinkMouseLeave}
            >
              Term and Conditions
            </a>
            <a 
              href="#privacy"
              style={styles.link}
              onMouseEnter={handleLinkMouseEnter}
              onMouseLeave={handleLinkMouseLeave}
            >
              Privacy Policy
            </a>
            <a 
              href="#shipping"
              style={styles.link}
              onMouseEnter={handleLinkMouseEnter}
              onMouseLeave={handleLinkMouseLeave}
            >
              Shipping Policy
            </a>
            <a 
              href="#sitemap"
              style={styles.link}
              onMouseEnter={handleLinkMouseEnter}
              onMouseLeave={handleLinkMouseLeave}
            >
              Sitemap
            </a>
          </div>

          {/* Location */}
          <div style={styles.column}>
            <h3 style={styles.columnTitle}>Location</h3>
            <a 
              href="mailto:support@euphoria.in"
              style={styles.link}
              onMouseEnter={handleLinkMouseEnter}
              onMouseLeave={handleLinkMouseLeave}
            >
              support@euphoria.in
            </a>
            <p style={styles.link}>
              Eklingpura Chouraha, Ahmedabad Main Road
            </p>
            <p style={styles.link}>
              (NH 8- Near Mahadev Hotel) Udaipur, India- 313002
            </p>
          </div>
        </div>

        {/* Social Icons and Download App Section */}
        <div style={styles.bottomRow}>
          <div style={styles.socialIcons}>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.socialIcon}
              onMouseEnter={handleSocialMouseEnter}
              onMouseLeave={handleSocialMouseLeave}
            >
              <img src={facebookImg} alt="Facebook" style={styles.socialIconImg} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.socialIcon}
              onMouseEnter={handleSocialMouseEnter}
              onMouseLeave={handleSocialMouseLeave}
            >
              <img src={instagramImg} alt="Instagram" style={styles.socialIconImg} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.socialIcon}
              onMouseEnter={handleSocialMouseEnter}
              onMouseLeave={handleSocialMouseLeave}
            >
              <img src={twitterImg} alt="Twitter" style={styles.socialIconImg} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.socialIcon}
              onMouseEnter={handleSocialMouseEnter}
              onMouseLeave={handleSocialMouseLeave}
            >
              <img src={linkedinImg} alt="LinkedIn" style={styles.socialIconImg} />
            </a>
          </div>

          <div style={styles.appSection}>
            <h3 style={styles.appTitle}>Download The App</h3>
            <div style={styles.appButtons}>
              <a
                href="https://play.google.com"
                target="_blank"
                rel="noopener noreferrer"
                style={styles.appButton}
                onMouseEnter={handleAppButtonMouseEnter}
                onMouseLeave={handleAppButtonMouseLeave}
              >
                <img src={playstoreImg} alt="Google Play Store" style={styles.appButtonImg} />
              </a>
              <a
                href="https://apps.apple.com"
                target="_blank"
                rel="noopener noreferrer"
                style={styles.appButton}
                onMouseEnter={handleAppButtonMouseEnter}
                onMouseLeave={handleAppButtonMouseLeave}
              >
                <img src={appstoreImg} alt="Apple App Store" style={styles.appButtonImg} />
              </a>
            </div>
          </div>
        </div>

        {/* Popular Categories */}
        <div style={styles.categoriesSection}>
          <div 
            style={styles.categoriesHeader}
            onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
          >
            <h3 style={styles.categoriesTitle}>Popular Categories</h3>
            <img src={downImg} alt="Toggle" style={styles.downArrow} />
          </div>
          <div style={styles.categoriesContent}>
            <p style={styles.link}>Men's Clothing • Women's Clothing • Kids Clothing • Accessories</p>
          </div>
        </div>

        {/* Copyright */}
        <div style={styles.copyright}>
          <p>Copyright © 2023 Euphoria Folks Pvt Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;