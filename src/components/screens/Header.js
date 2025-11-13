import React, { useState } from "react";
import { Search, Menu, X } from "lucide-react";
import styled from "styled-components";
import logo from "../assets/logo.svg";
import heartImg from "../assets/heart.png";
import userImg from "../assets/user.png";
import cartImg from "../assets/cart.png";

// Styled components
const HeaderContainer = styled.header`
  width: 100%;
  height: auto;
  min-height: 70px;
  background-color: #ffffff;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: center;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 1000;

  @media (min-width: 768px) {
    min-height: 80px;
  }

  @media (min-width: 1024px) {
    min-height: 100px;
  }
`;

const HeaderWrapper = styled.div`
  max-width: 1400px;
  width: 100%;
  padding: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (min-width: 768px) {
    padding: 1.25rem;
  }

  @media (min-width: 1024px) {
    padding: 1.5rem;
  }
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  font-style: italic;
  font-weight: bold;
  font-size: 1.25rem;
  color: #000000ff;
  flex-shrink: 0;

  img {
    height: 35px;
    width: auto;
    margin-right: 8px;
  }

  @media (min-width: 768px) {
    font-size: 1.5rem;
    
    img {
      height: 45px;
      margin-right: 10px;
    }
  }

  @media (min-width: 1024px) {
    img {
      height: 50px;
    }
  }
`;

const Nav = styled.nav`
  display: none;

  @media (min-width: 1024px) {
    display: flex;
    gap: 2rem;
  }
`;

const NavButton = styled.button`
  background: none;
  border: none;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  padding: 0.5rem 0;
  border-bottom: ${(props) => (props.active ? "2px solid #111827" : "none")};
  color: ${(props) => (props.active ? "#111827" : "#4B5563")};
  transition: color 0.2s;

  &:hover {
    color: #111827;
  }
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;

  @media (min-width: 768px) {
    gap: 1rem;
  }

  @media (min-width: 1024px) {
    gap: 1.5rem;
  }
`;

const SearchBarContainer = styled.div`
  display: none;

  @media (min-width: 1024px) {
    display: flex;
    align-items: center;
    background-color: #f3f4f6;
    border-radius: 0.5rem;
    padding: 0.6rem 0.75rem;
    width: 16rem;

    input {
      background: transparent;
      border: none;
      outline: none;
      font-size: 0.875rem;
      color: #374151;
      width: 100%;
    }

    &:hover {
      background-color: #e5e7eb;
    }
  }
`;

const MobileSearchButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  cursor: pointer;
  background-color: #f6f6f6;
  border: 0;
  border-radius: 8px;
  transition: all 0.2s;

  &:hover {
    background-color: #e5e7eb;
  }

  @media (min-width: 1024px) {
    display: none;
  }
`;

const IconButton = styled.button`
  padding: 0.5rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f6f6f6;
  transition: all 0.2s;
  border: 0px;
  border-radius: 8px;

  img {
    width: 1.25rem;
    height: 1.25rem;
  }

  &:hover {
    background-color: #e5e7eb;
  }

  @media (min-width: 768px) {
    img {
      width: 1.5rem;
      height: 1.5rem;
    }
  }
`;

const MenuButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  cursor: pointer;
  background-color: #f6f6f6;
  border: 0;
  border-radius: 8px;
  transition: all 0.2s;

  &:hover {
    background-color: #e5e7eb;
  }

  @media (min-width: 1024px) {
    display: none;
  }
`;

const MobileMenu = styled.div`
  position: fixed;
  top: 0;
  right: ${(props) => (props.isOpen ? "0" : "-100%")};
  width: 80%;
  max-width: 320px;
  height: 100vh;
  background-color: #ffffff;
  box-shadow: -2px 0 10px rgba(0, 0, 0, 0.1);
  transition: right 0.3s ease-in-out;
  z-index: 2000;
  overflow-y: auto;
  padding: 1.5rem;

  @media (min-width: 1024px) {
    display: none;
  }
`;

const MobileMenuHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e5e7eb;
`;

const MobileMenuTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 700;
  color: #111827;
  margin: 0;
`;

const CloseButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  cursor: pointer;
  background-color: #f6f6f6;
  border: 0;
  border-radius: 8px;
  transition: all 0.2s;

  &:hover {
    background-color: #e5e7eb;
  }
`;

const MobileNavList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const MobileNavItem = styled.li`
  padding: 1rem 0;
  border-bottom: 1px solid #f3f4f6;

  button {
    width: 100%;
    text-align: left;
    background: none;
    border: none;
    font-size: 1.1rem;
    font-weight: 600;
    cursor: pointer;
    color: ${(props) => (props.active ? "#111827" : "#4B5563")};
    transition: color 0.2s;

    &:hover {
      color: #111827;
    }
  }
`;

const MobileSearchContainer = styled.div`
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid #e5e7eb;

  input {
    width: 100%;
    padding: 0.75rem;
    background-color: #f3f4f6;
    border: none;
    border-radius: 0.5rem;
    font-size: 0.875rem;
    color: #374151;
    outline: none;

    &:focus {
      background-color: #e5e7eb;
    }
  }
`;

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1500;
  display: ${(props) => (props.isOpen ? "block" : "none")};
  transition: opacity 0.3s ease-in-out;
  opacity: ${(props) => (props.isOpen ? "1" : "0")};
`;

const HiddenOnMobile = styled.div`
  display: none;

  @media (min-width: 768px) {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }
`;

export default function Header() {
  const [activeNav, setActiveNav] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navItems = ["Shop", "Men", "Women", "Combos", "Joggers"];

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleNavClick = (item) => {
    setActiveNav(item);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <HeaderContainer>
        <HeaderWrapper>
          {/* Logo */}
          <Logo>
            <img src={logo} alt="Euphoria Logo" />
          </Logo>

          {/* Desktop Navigation */}
          <Nav>
            {navItems.map((item) => (
              <NavButton
                key={item}
                active={activeNav === item}
                onClick={() => setActiveNav(item)}
              >
                {item}
              </NavButton>
            ))}
          </Nav>

          {/* Right Section */}
          <RightSection>
            {/* Desktop Search Bar */}
            <SearchBarContainer>
              <Search
                style={{
                  width: "1.25rem",
                  height: "1.25rem",
                  color: "#9CA3AF",
                  marginRight: "0.5rem",
                }}
              />
              <input type="text" placeholder="Search" />
            </SearchBarContainer>

            {/* Mobile Search Button */}
            <MobileSearchButton>
              <Search size={20} color="#4B5563" />
            </MobileSearchButton>

            {/* Icons - Hidden on smallest screens */}
            <HiddenOnMobile>
              <IconButton>
                <img src={heartImg} alt="Wishlist" />
              </IconButton>
              <IconButton>
                <img src={userImg} alt="User" />
              </IconButton>
              <IconButton>
                <img src={cartImg} alt="Cart" />
              </IconButton>
            </HiddenOnMobile>

            {/* Cart - Always visible */}
            <IconButton className="mobile-cart">
              <img src={cartImg} alt="Cart" />
            </IconButton>

            {/* Mobile Menu Button */}
            <MenuButton onClick={toggleMobileMenu}>
              <Menu size={24} color="#4B5563" />
            </MenuButton>
          </RightSection>
        </HeaderWrapper>
      </HeaderContainer>

      {/* Overlay */}
      <Overlay isOpen={mobileMenuOpen} onClick={toggleMobileMenu} />

      {/* Mobile Menu */}
      <MobileMenu isOpen={mobileMenuOpen}>
        <MobileMenuHeader>
          <MobileMenuTitle>Menu</MobileMenuTitle>
          <CloseButton onClick={toggleMobileMenu}>
            <X size={24} color="#4B5563" />
          </CloseButton>
        </MobileMenuHeader>

        {/* Mobile Navigation */}
        <MobileNavList>
          {navItems.map((item) => (
            <MobileNavItem key={item} active={activeNav === item}>
              <button onClick={() => handleNavClick(item)}>{item}</button>
            </MobileNavItem>
          ))}
        </MobileNavList>

        {/* Mobile Search */}
        <MobileSearchContainer>
          <input type="text" placeholder="Search products..." />
        </MobileSearchContainer>

        {/* Mobile Icons Section */}
        <MobileSearchContainer>
          <div style={{ display: "flex", gap: "0.75rem", marginTop: "1rem" }}>
            <IconButton>
              <img src={heartImg} alt="Wishlist" />
            </IconButton>
            <IconButton>
              <img src={userImg} alt="User" />
            </IconButton>
          </div>
        </MobileSearchContainer>
      </MobileMenu>

      {/* Custom CSS for additional responsive tweaks */}
      <style>{`
        @media (max-width: 767px) {
          .mobile-cart {
            display: flex !important;
          }
        }

        @media (min-width: 768px) {
          .mobile-cart {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}