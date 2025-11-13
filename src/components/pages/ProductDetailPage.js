import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ShoppingCart, ChevronRight, CreditCard, Package, RefreshCw, Truck, ChevronUp, ChevronDown } from 'lucide-react';

// Import images
import blackSweatshirtImg from "../assets/blacksweatshirt.png";
import blackShortsImg from "../assets/blackshorts.png";
import lavenderHoodiesImg from "../assets/lavenderhoodies.png";
import linePatternImg from "../assets/linepattern.png";
import HatHoodieImg from "../assets/hat_hoodie.jpg";
import HoodieShortImg from "../assets/hoodie_short.jpg";
import MenShortImg from "../assets/men_short.png";

const ProductDetailPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [selectedSize, setSelectedSize] = useState('L');
  const [selectedColor, setSelectedColor] = useState('black');
  const [selectedImage, setSelectedImage] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  // Product data
  const productsData = {
    1: {
      id: 1,
      name: 'Raven Hoodie With Black colored Design',
      breadcrumb: ['Shop', 'Women', 'Top'],
      price: 63.00,
      rating: 3.5,
      reviews: 120,
      images: [HoodieShortImg, blackSweatshirtImg, HatHoodieImg],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: [
        { name: 'black', hex: '#000000' },
        { name: 'yellow', hex: '#FFD700' },
        { name: 'pink', hex: '#FF69B4' },
        { name: 'red', hex: '#DC143C' }
      ],
      description: "100% Bio-washed Cotton – makes the fabric extra soft & silky. Flexible ribbed crew neck. Precisely stitched with no pilling & no fading. Provide all-time comfort. Anytime, anywhere. Infinite range of matte-finish HD prints.",
      details: {
        fabric: 'Bio-washed Cotton',
        pattern: 'Printed',
        fit: 'Regular-fit',
        neck: 'Round Neck',
        sleeve: 'Half-sleeves',
        style: 'Casual Wear'
      }
    },
    2: {
      id: 2,
      name: 'Line Pattern Black Hoodie',
      breadcrumb: ['Shop', 'Men', 'Hoodie'],
      price: 37.00,
      rating: 4.3,
      reviews: 85,
      images: [HoodieShortImg, linePatternImg, blackSweatshirtImg],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: [
        { name: 'black', hex: '#000000' },
        { name: 'white', hex: '#FFFFFF' }
      ],
      description: "Trendy line pattern hoodie with modern design. Soft material ensures comfort all day long. Perfect for casual outings and streetwear fashion.",
      details: {
        fabric: 'Cotton Blend',
        pattern: 'Line Pattern',
        fit: 'Regular-fit',
        neck: 'Hooded',
        sleeve: 'Full-sleeves',
        style: 'Streetwear'
      }
    },
    3: {
      id: 3,
      name: 'Black Shorts',
      breadcrumb: ['Shop', 'Men', 'Bottom'],
      price: 37.00,
      rating: 4.7,
      reviews: 203,
      images: [HoodieShortImg, blackShortsImg, linePatternImg],
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'black', hex: '#000000' },
        { name: 'grey', hex: '#808080' },
        { name: 'navy', hex: '#000080' },
        { name: 'olive', hex: '#808000' }
      ],
      description: "Comfortable black shorts perfect for workouts or casual wear. Breathable fabric with elastic waistband. Ideal for summer and active lifestyle.",
      details: {
        fabric: 'Polyester Blend',
        pattern: 'Solid',
        fit: 'Regular-fit',
        waist: 'Elastic',
        length: 'Knee-length',
        style: 'Activewear'
      }
    },
    4: {
      id: 4,
      name: 'Lavender Hoodie with Style',
      breadcrumb: ['Shop', 'Women', 'Hoodie'],
      price: 119.00,
      rating: 4.8,
      reviews: 156,
      images: [HoodieShortImg, lavenderHoodiesImg, blackShortsImg],
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      colors: [
        { name: 'lavender', hex: '#E6E6FA' },
        { name: 'pink', hex: '#FFC0CB' },
        { name: 'purple', hex: '#800080' }
      ],
      description: "Beautiful lavender hoodie with premium quality. Soft, warm, and stylish for any season. Perfect blend of comfort and fashion statement.",
      details: {
        fabric: 'Premium Cotton',
        pattern: 'Solid',
        fit: 'Regular-fit',
        neck: 'Hooded',
        sleeve: 'Full-sleeves',
        style: 'Casual Wear'
      }
    }
  };

  const product = productsData[id] || productsData[1];

  const styles = {
    container: {
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    breadcrumb: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      marginBottom: '20px',
      fontSize: '14px',
      color: '#6B7280',
      flexWrap: 'wrap'
    },
    breadcrumbItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      cursor: 'pointer'
    },
    mainGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: '20px',
      marginBottom: '40px'
    },
    imageSection: {
      display: 'flex',
      flexDirection: 'column',
      gap: '15px'
    },
    thumbnailContainer: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: '8px',
      overflowX: 'auto',
      paddingBottom: '10px'
    },
    thumbnail: {
      minWidth: '60px',
      width: '60px',
      height: '60px',
      borderRadius: '8px',
      cursor: 'pointer',
      border: '2px solid #E5E7EB',
      objectFit: 'cover',
      transition: 'all 0.3s ease',
      flexShrink: 0
    },
    thumbnailActive: {
      border: '3px solid #8B5CF6',
      boxShadow: '0 0 0 1px #8B5CF6'
    },
    arrowButton: {
      width: '36px',
      height: '36px',
      minWidth: '36px',
      borderRadius: '50%',
      backgroundColor: '#1F2937',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      transition: 'all 0.3s ease',
      flexShrink: 0
    },
    mainImage: {
      width: '100%',
      height: 'auto',
      minHeight: '300px',
      maxHeight: '600px',
      objectFit: 'cover',
      borderRadius: '12px',
      backgroundColor: '#F3F4F6'
    },
    productInfo: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    },
    productTitle: {
      fontSize: '24px',
      fontWeight: '700',
      color: '#1F2937',
      margin: 0,
      lineHeight: '1.2'
    },
    ratingContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      paddingBottom: '20px',
      borderBottom: '1px solid #E5E7EB',
      flexWrap: 'wrap'
    },
    stars: {
      display: 'flex',
      alignItems: 'center',
      gap: '2px'
    },
    star: {
      color: '#FFD700',
      fontSize: '18px'
    },
    ratingText: {
      fontSize: '14px',
      color: '#1F2937',
      fontWeight: '500'
    },
    commentCount: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      fontSize: '14px',
      color: '#9CA3AF'
    },
    sizeSection: {
      marginBottom: '24px'
    },
    sectionHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '12px',
      flexWrap: 'wrap',
      gap: '8px'
    },
    label: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#1F2937'
    },
    sizeGuide: {
      fontSize: '14px',
      color: '#8B5CF6',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      fontWeight: '500'
    },
    sizeGrid: {
      display: 'flex',
      gap: '8px',
      flexWrap: 'wrap'
    },
    sizeButton: {
      padding: '10px 18px',
      border: '1px solid #D1D5DB',
      borderRadius: '8px',
      backgroundColor: 'white',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '500',
      transition: 'all 0.3s ease',
      minWidth: '50px',
      textAlign: 'center',
      color: '#6B7280'
    },
    sizeButtonActive: {
      backgroundColor: '#1F2937',
      color: 'white',
      border: '1px solid #1F2937'
    },
    colorSection: {
      marginBottom: '24px'
    },
    colorGrid: {
      display: 'flex',
      gap: '12px',
      marginTop: '12px',
      flexWrap: 'wrap'
    },
    colorButton: {
      width: '42px',
      height: '42px',
      borderRadius: '50%',
      cursor: 'pointer',
      border: '3px solid white',
      boxShadow: '0 0 0 2px #D1D5DB',
      transition: 'all 0.3s ease',
      position: 'relative'
    },
    colorButtonActive: {
      border: '3px solid white',
      boxShadow: '0 0 0 3px #1F2937'
    },
    buttonSection: {
      display: 'flex',
      gap: '12px',
      marginBottom: '30px',
      flexWrap: 'wrap'
    },
    addToCartBtn: {
      flex: '1 1 200px',
      padding: '14px 24px',
      backgroundColor: '#8B5CF6',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '16px',
      fontWeight: '600',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      transition: 'all 0.3s ease',
      minWidth: '150px'
    },
    priceBtn: {
      padding: '14px 30px',
      backgroundColor: 'white',
      color: '#1F2937',
      border: '2px solid #D1D5DB',
      borderRadius: '8px',
      fontSize: '20px',
      fontWeight: '700',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    featuresGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
      gap: '16px',
      paddingTop: '30px',
      borderTop: '1px solid #E5E7EB'
    },
    featureItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    },
    featureIcon: {
      color: '#6B7280',
      flexShrink: 0
    },
    featureText: {
      fontSize: '14px',
      color: '#1F2937',
      fontWeight: '500'
    },
    tabSection: {
      marginTop: '40px',
      borderTop: '1px solid #E5E7EB',
      paddingTop: '30px'
    },
    tabs: {
      display: 'flex',
      gap: '16px',
      borderBottom: '2px solid #E5E7EB',
      marginBottom: '24px',
      overflowX: 'auto',
      flexWrap: 'nowrap'
    },
    tab: {
      padding: '10px 0',
      fontSize: '14px',
      fontWeight: '500',
      color: '#6B7280',
      cursor: 'pointer',
      borderBottom: '2px solid transparent',
      marginBottom: '-2px',
      transition: 'all 0.3s ease',
      whiteSpace: 'nowrap',
      flexShrink: 0
    },
    tabActive: {
      color: '#1F2937',
      borderBottom: '2px solid #8B5CF6'
    },
    tabContent: {
      fontSize: '14px',
      lineHeight: '1.8',
      color: '#4B5563'
    },
    detailsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
      gap: '16px',
      marginTop: '20px'
    },
    detailItem: {
      padding: '16px',
      backgroundColor: '#F9FAFB',
      borderRadius: '8px'
    },
    detailLabel: {
      fontSize: '12px',
      color: '#6B7280',
      marginBottom: '6px'
    },
    detailValue: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#1F2937'
    },
    similarProductsSection: {
      marginTop: '60px',
      marginBottom: '40px'
    },
    similarProductsTitle: {
      fontSize: '24px',
      fontWeight: '700',
      color: '#1F2937',
      marginBottom: '30px',
      borderLeft: '4px solid #8B5CF6',
      paddingLeft: '12px'
    },
    productsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
      gap: '20px'
    },
    productCard: {
      cursor: 'pointer',
      transition: 'transform 0.3s ease'
    },
    productImageContainer: {
      position: 'relative',
      borderRadius: '12px',
      overflow: 'hidden',
      marginBottom: '12px',
      width: '100%',
      paddingBottom: '156%',
      backgroundColor: '#F3F4F6'
    },
    productImage: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    },
    wishlistBtn: {
      position: 'absolute',
      top: '12px',
      right: '12px',
      width: '32px',
      height: '32px',
      borderRadius: '50%',
      backgroundColor: 'white',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      transition: 'all 0.3s ease',
      zIndex: 1
    },
    productCardInfo: {
      padding: '0 4px'
    },
    productCardTitle: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#1F2937',
      margin: '0 0 6px 0',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    },
    productCardBrand: {
      fontSize: '12px',
      color: '#6B7280',
      margin: '0 0 8px 0'
    },
    productCardPrice: {
      fontSize: '16px',
      fontWeight: '700',
      color: '#1F2937',
      margin: 0
    }
  };

  // Media query styles
  const mediaStyles = `
    @media (min-width: 768px) {
      .main-grid {
        grid-template-columns: 100px 1fr 1fr !important;
      }
      
      .thumbnail-container {
        flex-direction: column !important;
      }
      
      .thumbnail {
        min-width: 80px !important;
        width: 80px !important;
        height: 80px !important;
      }
      
      .product-title {
        font-size: 32px !important;
      }
      
      .products-grid {
        grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)) !important;
      }
    }
    
    @media (min-width: 1024px) {
      .main-grid {
        grid-template-columns: 120px 1fr 1fr !important;
        gap: 30px !important;
      }
      
      .thumbnail {
        min-width: 100px !important;
        width: 100px !important;
        height: 100px !important;
      }
      
      .product-title {
        font-size: 36px !important;
      }
      
      .main-image {
        height: 600px !important;
      }
      
      .products-grid {
        grid-template-columns: repeat(4, 1fr) !important;
      }
      
      .container {
        padding: 40px 20px !important;
      }
    }
    
    @media (max-width: 640px) {
      .button-section {
        flex-direction: column !important;
      }
      
      .add-to-cart-btn {
        width: 100% !important;
      }
      
      .price-btn {
        width: 100% !important;
      }
      
      .features-grid {
        grid-template-columns: 1fr !important;
      }
    }
  `;

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} style={styles.star}>
          {i <= Math.floor(rating) ? '★' : i - rating < 1 ? '★' : '☆'}
        </span>
      );
    }
    return stars;
  };

  const handleAddToCart = () => {
    alert(`Added ${product.name} (Size: ${selectedSize}, Color: ${selectedColor}) to cart!`);
  };

  const handlePrevImage = () => {
    setSelectedImage((prev) => (prev > 0 ? prev - 1 : product.images.length - 1));
  };

  const handleNextImage = () => {
    setSelectedImage((prev) => (prev < product.images.length - 1 ? prev + 1 : 0));
  };

  return (
    <>
      <style>{mediaStyles}</style>
      <div style={styles.container} className="container">
        {/* Breadcrumb */}
        <div style={styles.breadcrumb}>
          {product.breadcrumb.map((item, index) => (
            <div key={index} style={styles.breadcrumbItem}>
              <span onClick={() => navigate('/')}>{item}</span>
              {index < product.breadcrumb.length - 1 && <ChevronRight size={16} />}
            </div>
          ))}
        </div>

        {/* Main Product Section */}
        <div style={styles.mainGrid} className="main-grid">
          {/* Thumbnail Images */}
          <div style={styles.thumbnailContainer} className="thumbnail-container">
            {/* Arrow */}
            <button 
              style={styles.arrowButton}
              onClick={handlePrevImage}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#374151'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#1F2937'}
            >
              <ChevronUp size={18} />
            </button>

            {product.images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`Product ${index + 1}`}
                style={{
                  ...styles.thumbnail,
                  ...(selectedImage === index ? styles.thumbnailActive : {})
                }}
                className="thumbnail"
                onClick={() => setSelectedImage(index)}
              />
            ))}

            {/* Arrow */}
            <button 
              style={styles.arrowButton}
              onClick={handleNextImage}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#374151'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#1F2937'}
            >
              <ChevronDown size={18} />
            </button>
          </div>

          {/* Main Image */}
          <div style={styles.imageSection}>
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              style={styles.mainImage}
              className="main-image"
            />
          </div>

          {/* Product Info */}
          <div style={styles.productInfo}>
            <h1 style={styles.productTitle} className="product-title">{product.name}</h1>

            {/* Rating */}
            <div style={styles.ratingContainer}>
              <div style={styles.stars}>{renderStars(product.rating)}</div>
              <span style={styles.ratingText}>{product.rating}</span>
              <div style={styles.commentCount}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
                <span>{product.reviews} comment</span>
              </div>
            </div>

            {/* Size Selection */}
            <div style={styles.sizeSection}>
              <div style={styles.sectionHeader}>
                <span style={styles.label}>Select Size</span>
                <span style={styles.sizeGuide}>
                  Size Guide <ChevronRight size={14} />
                </span>
              </div>
              <div style={styles.sizeGrid}>
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    style={{
                      ...styles.sizeButton,
                      ...(selectedSize === size ? styles.sizeButtonActive : {})
                    }}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div style={styles.colorSection}>
              <span style={styles.label}>Colours Available</span>
              <div style={styles.colorGrid}>
                {product.colors.map((color) => (
                  <div
                    key={color.name}
                    style={{
                      ...styles.colorButton,
                      backgroundColor: color.hex,
                      ...(selectedColor === color.name ? styles.colorButtonActive : {})
                    }}
                    onClick={() => setSelectedColor(color.name)}
                  />
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div style={styles.buttonSection} className="button-section">
              <button
                style={styles.addToCartBtn}
                className="add-to-cart-btn"
                onClick={handleAddToCart}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#7C3AED'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#8B5CF6'}
              >
                <ShoppingCart size={18} />
                Add to cart
              </button>
              <div style={styles.priceBtn} className="price-btn">${product.price.toFixed(2)}</div>
            </div>

            {/* Features */}
            <div style={styles.featuresGrid} className="features-grid">
              <div style={styles.featureItem}>
                <CreditCard size={20} style={styles.featureIcon} />
                <span style={styles.featureText}>Secure payment</span>
              </div>
              <div style={styles.featureItem}>
                <Package size={20} style={styles.featureIcon} />
                <span style={styles.featureText}>Size & Fit</span>
              </div>
              <div style={styles.featureItem}>
                <Truck size={20} style={styles.featureIcon} />
                <span style={styles.featureText}>Free shipping</span>
              </div>
              <div style={styles.featureItem}>
                <RefreshCw size={20} style={styles.featureIcon} />
                <span style={styles.featureText}>Free Returns</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div style={styles.tabSection}>
          <div style={styles.tabs}>
            <div
              style={{
                ...styles.tab,
                ...(activeTab === 'description' ? styles.tabActive : {})
              }}
              onClick={() => setActiveTab('description')}
            >
              Description
            </div>
            <div
              style={{
                ...styles.tab,
                ...(activeTab === 'comments' ? styles.tabActive : {})
              }}
              onClick={() => setActiveTab('comments')}
            >
              User comments <span style={{ marginLeft: '6px' }}>0</span>
            </div>
            <div
              style={{
                ...styles.tab,
                ...(activeTab === 'qa' ? styles.tabActive : {})
              }}
              onClick={() => setActiveTab('qa')}
            >
              Q & A <span style={{ marginLeft: '6px' }}>0</span>
            </div>
          </div>

          <div style={styles.tabContent}>
            {activeTab === 'description' && (
              <>
                <p>{product.description}</p>
                <div style={styles.detailsGrid}>
                  {Object.entries(product.details).map(([key, value]) => (
                    <div key={key} style={styles.detailItem}>
                      <div style={styles.detailLabel}>{key.charAt(0).toUpperCase() + key.slice(1)}</div>
                      <div style={styles.detailValue}>{value}</div>
                    </div>
                  ))}
                </div>
              </>
            )}
            {activeTab === 'comments' && <p>No comments yet. Be the first to comment!</p>}
            {activeTab === 'qa' && <p>No questions yet. Ask a question about this product!</p>}
          </div>
        </div>

        {/* Similar Products Section */}
        <div style={styles.similarProductsSection}>
          <h2 style={styles.similarProductsTitle}>Similar Products</h2>
          <div style={styles.productsGrid} className="products-grid">
            {/* Product 1 */}
            <div style={styles.productCard}>
              <div style={styles.productImageContainer}>
                <img src={blackSweatshirtImg} alt="White T-Shirt" style={styles.productImage} />
                <button style={styles.wishlistBtn}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                  </svg>
                </button>
              </div>
              <div style={styles.productCardInfo}>
                <h3 style={styles.productCardTitle}>White T-Shirt</h3>
                <p style={styles.productCardBrand}>Priya's Brand</p>
                <p style={styles.productCardPrice}>$13.00</p>
              </div>
            </div>

            {/* Product 2 */}
            <div style={styles.productCard}>
              <div style={styles.productImageContainer}>
                <img src={linePatternImg} alt="Dark Green Sweatshirt" style={styles.productImage} />
                <button style={styles.wishlistBtn}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                  </svg>
                </button>
              </div>
              <div style={styles.productCardInfo}>
                <h3 style={styles.productCardTitle}>Dark Green Sweatshirt...</h3>
                <p style={styles.productCardBrand}>Roboto's Brand</p>
                <p style={styles.productCardPrice}>$127.00</p>
              </div>
            </div>

            {/* Product 3 */}
            <div style={styles.productCard}>
              <div style={styles.productImageContainer}>
                <img src={lavenderHoodiesImg} alt="Lavender Sweatshirt" style={styles.productImage} />
                <button style={styles.wishlistBtn}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                  </svg>
                </button>
              </div>
              <div style={styles.productCardInfo}>
                <h3 style={styles.productCardTitle}>Lavender Sweatshirt ...</h3>
                <p style={styles.productCardBrand}>Jhanvi's Brand</p>
                <p style={styles.productCardPrice}>$133.00</p>
              </div>
            </div>

            {/* Product 4 */}
            <div style={styles.productCard}>
              <div style={styles.productImageContainer}>
                <img src={MenShortImg} alt="Urban jacket with white" style={styles.productImage} />
                <button style={styles.wishlistBtn}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                  </svg>
                </button>
              </div>
              <div style={styles.productCardInfo}>
                <h3 style={styles.productCardTitle}>Urban jacket with white ...</h3>
                <p style={styles.productCardBrand}>Sagar's Brand</p>
                <p style={styles.productCardPrice}>$79.00</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetailPage