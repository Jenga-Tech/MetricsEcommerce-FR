import React, { useState } from "react";
import "./KitchenStorePage.css";

import barboard from "./Photo/barboard.jpg";
import barboard2 from "./Photo/barboard2.jpg";
import blender from "./Photo/blender.jpg";
import blender2 from "./Photo/blender2.jpg";
import coffee from "./Photo/coffee.jpg";
import coffee2 from "./Photo/coffee2.jpg";
import cooker from "./Photo/cooker.jpg";
import cooker2 from "./Photo/cooker2.jpg";
import flask from "./Photo/flask.jpg";
import flask2 from "./Photo/flask2.jpg";
import fryer from "./Photo/fryer.jpg";
import fryer2 from "./Photo/fryer2.jpg";
import fryingpan from "./Photo/fryingpan.jpg";
import fryingpan2 from "./Photo/fryingpan2.jpg";
import jar from "./Photo/jar.jpg";
import jar2 from "./Photo/jar2.jpg";
import knifeset from "./Photo/knifeset.jpg";
import knifeset2 from "./Photo/knifeset2.jpg";
import leftbanner from "./Photo/leftbanner.jpg";
import microwave from "./Photo/microwave.jpg";
import nonstick from "./Photo/nonstick.jpg";
import nonstick2 from "./Photo/nonstick2.jpg";
import oven from "./Photo/oven.jpg";
import oven2 from "./Photo/oven2.jpg";
import plumaze from "./Photo/plumaze.jpg";
import plumaze2 from "./Photo/plumaze2.jpg";
import pryer from "./Photo/pryer.jpg";
import pryer2 from "./Photo/pryer2.jpg";
import redfry from "./Photo/redfry.jpg";
import redfry2 from "./Photo/redfry2.jpg";
import trash from "./Photo/trash.jpg";
import trash2 from "./Photo/trash2.jpg";


// --- MOCK DATA ---
const productData = [
  {
    id: 1,
    name: "Double Wall Stainless Steel Vacuum Reusable Food Storage Jar",
    brand: "24kitchen",
    rating: 5,
    price: 37.5,
    oldPrice: 50.0,
    save: 25,
    image1: flask,
    image2: flask2,
  },
  {
    id: 2,
    name: "Fryer With Touch Screen Basket Separated Air Fryer",
    brand: "ashley",
    rating: 5,
    price: 88.0,
    oldPrice: 100.0,
    save: 12,
    image1: fryer,
    image2: fryer2,
  },
  {
    id: 3,
    name: "Plumaze Wooden Kitchen Cooking Set Natural Eco",
    brand: "baker",
    rating: 4,
    price: 40.0,
    oldPrice: null,
    save: null,
    image1: plumaze,
    image2: plumaze2,
  },
  {
    id: 4,
    name: "Prairie Signature 5qt Nonstick Cast Aluminum Dutch Oven",
    brand: "butcher",
    rating: 5,
    price: 51.6,
    oldPrice: 60.0,
    save: 14,
    image1: pryer,
    image2: pryer2,
  },
  {
    id: 5,
    name: "Beautiful Power Exact Blender System Barrymore",
    brand: "cheddsrs",
    rating: 4,
    price: 124.5,
    oldPrice: 150.0,
    save: 17,
    image1: blender,
    image2: blender2,
  },
  {
    id: 6,
    name: "Mainstays Gallon Trash Can Plastic Swing Top",
    brand: "gorenje",
    rating: 5,
    price: 37.8,
    oldPrice: 45.0,
    save: 16,
    image1: trash,
    image2: trash2,
  },
  {
    id: 7,
    name: "Table Medium Ceramic Black Ribbed Kitchen Jar",
    brand: "idealhome",
    rating: 5,
    price: 30.0,
    oldPrice: null,
    save: null,
    image1: jar,
    image2: jar2,
  },
  {
    id: 8,
    name: "2 QT Slow Cooker, Matte Black Finish",
    brand: "kitchen",
    rating: 5,
    price: 55.0,
    oldPrice: null,
    save: null,
    image1: cooker,
    image2: cooker2,
  },
  {
    id: 9,
    name: "Hamilton Beach 0.9 ft Countertop Microwave Oven",
    brand: "kitchena",
    rating: 5,
    price: 304.5,
    oldPrice: 350.0,
    save: 13,
    image1: oven,
    image2: oven2,
  },
  {
    id: 10,
    name: "12 Cup Programmable Coffee Maker with Strong Brew",
    brand: "kitchener",
    rating: 5,
    price: 328.0,
    oldPrice: 400.0,
    save: 18,
    image1: coffee,
    image2: coffee2,
  },
  {
    id: 11,
    name: "Farberware High Performance Nonstick 12-Inch Skillet",
    brand: "medamints",
    rating: 5,
    price: 68.0,
    oldPrice: 80.0,
    save: 15,
    image1: fryingpan,
    image2: fryingpan2,
  },
  {
    id: 12,
    name: "Farberware Professional Forged Triple Rivet Knife Set",
    brand: "miele",
    rating: 5,
    price: 53.4,
    oldPrice: 60.0,
    save: 11,
    image1: knifeset,
    image2: knifeset2,
  },
  {
    id: 13,
    name: "Beautiful 3 Qt Air Fryer with TurboCrisp Technology",
    brand: "popeyes",
    rating: 5,
    price: 280.0,
    oldPrice: 350.0,
    save: 20,
    image1: redfry,
    image2: redfry2,
  },
  {
    id: 14,
    name: "Thyme & Table 2-Piece Bar Board and Cutting Knife Set",
    brand: "recipes",
    rating: 5,
    price: 62.4,
    oldPrice: 80.0,
    save: 22,
    image1: barboard,
    image2: barboard2,
  },
  {
    id: 15,
    name: "Nonstick Carbon Steel Oven Safe Bakeware 6 Piece Set",
    brand: "viking",
    rating: 5,
    price: 75.0,
    oldPrice: 100.0,
    save: 25,
    image1: nonstick,
    image2: nonstick2,
  },
];

// --- ALL COMPONENTS DEFINED AT THE TOP LEVEL ---

const Icon = ({ name, className }) => (
  <i className={`icon ${className || ""} icon-${name}`}></i>
);

const Header = () => (
  <header className="header">
    <div className="promo-banner">
      <p>
        Get Up To 50% OFF Kitchen Items <a href="#">Shop Now</a>
      </p>
    </div>
    <div className="container header-main">
      <div className="logo">
        <h1>MATRICS</h1>
        <p>The Online Kitchen Store</p>
      </div>
      <div className="search-bar">
        <input type="text" placeholder="Search Product Here..." />
        <button>
          <Icon name="search" />
        </button>
      </div>
      <div className="action-icons">
        <a href="#" className="icon-link">
          <Icon name="sync" />
          <span className="badge">0</span>
        </a>
        <a href="#" className="icon-link">
          <Icon name="heart" />
          <span className="badge">0</span>
        </a>
        <a href="#" className="icon-link">
          <Icon name="shopping-cart" />
          <span className="badge">0</span>
        </a>
      </div>
    </div>
  </header>
);

const TopBar = () => {
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const languages = [
    { code: "us", name: "English" },
    { code: "fr", name: "Français" },
    { code: "es", name: "Español" },
    { code: "it", name: "Italiano" },
    { code: "de", name: "Deutsch" },
    { code: "sa", name: " السعودِيَّة" },
  ];
  return (
    <div className="top-bar">
      <div className="container top-bar-content">
        <div className="contact-info">
          <a href="tel:+11234567890">
            <Icon name="phone" /> (+1) 1234-567-890
          </a>
          <a href="mailto:example@domain.com">
            <Icon name="envelope" /> example@domain.com
          </a>
        </div>
        <div className="user-options">
          <div
            className="language-selector"
            onMouseEnter={() => setLangDropdownOpen(true)}
            onMouseLeave={() => setLangDropdownOpen(false)}
          >
            <button className="dropdown-toggle">
              En <Icon name="chevron-down" />
            </button>
            {langDropdownOpen && (
              <ul className="dropdown-menu">
                {languages.map((lang) => (
                  <li key={lang.code}>
                    <a href="#">
                      <span
                        className={`flag-icon flag-icon-${lang.code}`}
                      ></span>{" "}
                      {lang.name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="currency-selector">
            <button className="dropdown-toggle">
              $ USD <Icon name="chevron-down" />
            </button>
          </div>
          <a href="#">
            <Icon name="map-marker" /> Store Locator
          </a>
          <a href="#">
            <Icon name="truck" /> Track Your Order
          </a>
          <a href="#">
            <Icon name="user" /> My Account
          </a>
        </div>
      </div>
    </div>
  );
};

const AccessoriesDropdown = () => (
  <div className="mega-menu">
    <div className="mega-menu-content">
      <div className="menu-column">
        <h3>Preparation Tools</h3>
        <ul>
          <li>
            <a href="#">Chef's Knife</a>
          </li>
          <li>
            <a href="#">Cutting Board</a>
          </li>
          <li>
            <a href="#">Mixing Bowls</a>
          </li>
          <li>
            <a href="#">Colander</a>
          </li>
        </ul>
      </div>
      <div className="menu-column">
        <h3>Cookware Set</h3>
        <ul>
          <li>
            <a href="#">Large Pot</a>
          </li>
          <li>
            <a href="#">Grill Pan</a>
          </li>
          <li>
            <a href="#">Stockpot</a>
          </li>
          <li>
            <a href="#">Saucepan</a>
          </li>
        </ul>
      </div>
      <div className="menu-column">
        <h3>Kitchen Utensils</h3>
        <ul>
          <li>
            <a href="#">Spatula</a>
          </li>
          <li>
            <a href="#">Tongs</a>
          </li>
          <li>
            <a href="#">Ladle</a>
          </li>
          <li>
            <a href="#">Oven Mitts</a>
          </li>
        </ul>
      </div>
      <div className="menu-column">
        <h3>Appliances</h3>
        <ul>
          <li>
            <a href="#">Blender</a>
          </li>
          <li>
            <a href="#">Mixer</a>
          </li>
          <li>
            <a href="#">Juicer</a>
          </li>
          <li>
            <a href="#">Coffee Makers</a>
          </li>
        </ul>
      </div>
      <div className="menu-image-placeholder">
         <img src={microwave} alt="" />
      </div>
    </div>
  </div>
);

const MainNav = () => (
  <nav className="main-nav">
    <div className="container nav-content">
      <div className="browse-categories">
        <button>
          <Icon name="bars" /> Browse Categories
        </button>
      </div>
      <ul className="nav-links">
        <li className="has-dropdown">
          <a href="#">Accessories</a>
          <AccessoriesDropdown />
        </li>
        <li>
          <a href="#">Cookware</a>
        </li>
        <li>
          <a href="#">Colander</a>
        </li>
        <li>
          <a href="#">Stockpot</a>
        </li>
        <li>
          <a href="#">Blender</a>
        </li>
        <li>
          <a href="#">More</a>
        </li>
      </ul>
      <div className="gift-certificate">
        <a href="#">Gift Certificate</a>
      </div>
    </div>
  </nav>
);

const Breadcrumbs = () => (
  <div className="breadcrumbs">
    <div className="container">
      <p>
        <a href="#">Home</a> / <a href="#">Accessories</a> /{" "}
        <span>Appliances</span>
      </p>
    </div>
  </div>
);

const PriceSlider = () => (
  <div className="filter-group">
    <h3>Price</h3>
    <div className="price-slider-container">
      <p className="price-range-display">$30.00 - $400.00</p>
      <div className="slider-track">
        <div className="slider-handle left"></div>
        <div className="slider-handle right"></div>
      </div>
    </div>
  </div>
);

const PromoBanner = () => (
  <div className="promo-banner-card">
    <div
      className="promo-banner-bg"
      style={{ backgroundImage: `url(${leftbanner})` }}
    ></div>
    <div className="promo-banner-text">
      <span>New Trending</span>
      <h2>Flats Upto 60% Off</h2>
    </div>
  </div>
);

const MostViewedProducts = () => {
  const viewedProducts = productData.slice(0, 3);
  return (
    <div className="filter-group">
      <h3>Most View Product</h3>
      <ul className="most-viewed-list">
        {viewedProducts.map((product) => (
          <li key={product.id} className="viewed-product-item">
            <div className="viewed-product-image">
              <img src={product.image1} alt={product.name} />
            </div>
            <div className="viewed-product-details">
              <h4>{product.name}</h4>
              <div className="product-price">
                <span className="current-price">
                  ${product.price.toFixed(2)}
                </span>
                {product.oldPrice && (
                  <span className="old-price">
                    ${product.oldPrice.toFixed(2)}
                  </span>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
      <button className="all-products-btn">All Products</button>
    </div>
  );
};

const Sidebar = () => (
  <aside className="sidebar">
    <div className="filter-group">
      <h3>Shop By Category</h3>
      <ul>
        <li>
          <a href="#">Blender</a>
        </li>
        <li>
          <a href="#">Mixer</a>
        </li>
        <li>
          <a href="#">Juicer</a>
        </li>
        <li>
          <a href="#">Coffee Makers</a>
        </li>
      </ul>
    </div>
    <div className="filter-group">
      <h3>Size</h3>
      <ul>
        <li>
          <label>
            <input type="checkbox" /> S
          </label>
          <span>(20)</span>
        </li>
        <li>
          <label>
            <input type="checkbox" /> M
          </label>
          <span>(20)</span>
        </li>
        <li>
          <label>
            <input type="checkbox" /> L
          </label>
          <span>(20)</span>
        </li>
        <li>
          <label>
            <input type="checkbox" /> XL
          </label>
          <span>(19)</span>
        </li>
      </ul>
    </div>
    <div className="filter-group">
      <h3>Color</h3>
      <ul className="color-filter-list">
        <li>
          <label>
            <span className="color-swatch gray"></span> Gray
          </label>
          <span>(15)</span>
        </li>
        <li>
          <label>
            <span className="color-swatch taupe"></span> Taupe
          </label>
          <span>(3)</span>
        </li>
        <li>
          <label>
            <span className="color-swatch beige"></span> Beige
          </label>
          <span>(1)</span>
        </li>
        <li>
          <label>
            <span className="color-swatch red"></span> Red
          </label>
          <span>(7)</span>
        </li>
        <li>
          <label>
            <span className="color-swatch black"></span> Black
          </label>
          <span>(14)</span>
        </li>
      </ul>
    </div>
    <PriceSlider />
    <PromoBanner />
    <MostViewedProducts />
  </aside>
);

const CategoryHeader = () => (
  <div className="category-header">
    <h2 className="category-title">Appliances</h2>
    <p className="category-description">
      There are many variations of passages of Lorem Ipsum available, but the
      majority have suffered alteration in some form, by injected humour, or
      randomised words which don't look even slightly believable. If you are
      going to use a passage of Lorem Ipsum, you need to be sure there isn't
      anything embarrassing hidden in the middle of text. All the Lorem Ipsum
      generators on the internet tend to repeat predefined chunks as necessary.
    </p>
    <h3 className="subcategory-title">Subcategories</h3>
    <div className="subcategory-grid">
      <div className="subcategory-item">
        <div className="subcategory-image-placeholder">No image available</div>
        <p>Blender</p>
      </div>
      <div className="subcategory-item">
        <div className="subcategory-image-placeholder">No image available</div>
        <p>Mixer</p>
      </div>
      <div className="subcategory-item">
        <div className="subcategory-image-placeholder">No image available</div>
        <p>Juicer</p>
      </div>
      <div className="subcategory-item">
        <div className="subcategory-image-placeholder">No image available</div>
        <p>Coffee Makers</p>
      </div>
    </div>
  </div>
);

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div
      className="product-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="product-image-container">
        <img
          src={isHovered ? product.image2 : product.image1}
          alt={product.name}
        />
        {product.save && <div className="sale-badge">Save {product.save}%</div>}
      </div>
      <div className="product-details">
        <h4 className="product-name">{product.name}</h4>
        <p className="product-brand">{product.brand}</p>
        <div className="product-rating">
          {"★".repeat(product.rating)}
          {"☆".repeat(5 - product.rating)}
        </div>
        <div className="product-price">
          <span className="current-price">${product.price.toFixed(2)}</span>
          {product.oldPrice && (
            <span className="old-price">${product.oldPrice.toFixed(2)}</span>
          )}
        </div>
      </div>
      <button className="add-to-cart-btn">Add To Cart</button>
    </div>
  );
};

const ProductToolbar = ({ view, setView, productCount }) => {
  const [sortOpen, setSortOpen] = useState(false);
  const sortOptions = [
    "Relevance",
    "Sales, highest to lowest",
    "Name, A to Z",
    "Name, Z to A",
    "Price, low to high",
    "Price, high to low",
  ];
  return (
    <div className="product-toolbar">
      <div className="view-toggle">
        <button
          onClick={() => setView("grid")}
          className={view === "grid" ? "active" : ""}
        >
          <Icon name="grid" />
        </button>
        <button
          onClick={() => setView("list")}
          className={view === "list" ? "active" : ""}
        >
          <Icon name="list" />
        </button>
        <span>There are {productCount} products.</span>
      </div>
      <div className="sort-by-container">
        <button
          className="sort-by-toggle"
          onClick={() => setSortOpen(!sortOpen)}
        >
          Sort by: Relevance <Icon name="chevron-down" />
        </button>
        {sortOpen && (
          <ul className="sort-options">
            {sortOptions.map((opt) => (
              <li key={opt}>
                <a href="#">{opt}</a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

const Pagination = () => (
  <div className="pagination-bar">
    <p className="pagination-info">Showing 1-15 of 20 item(s)</p>
    <div className="pagination-controls">
      <button className="page-btn active">1</button>
      <button className="page-btn">2</button>
      <button className="page-btn">{">"}</button>
    </div>
  </div>
);

const MainContent = () => {
  const [view, setView] = useState("grid");
  return (
    <main className="main-content">
      <CategoryHeader />
      <ProductToolbar
        view={view}
        setView={setView}
        productCount={productData.length}
      />
      <div className={`product-container ${view}`}>
        {productData.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <Pagination />
    </main>
  );
};

const Newsletter = () => (
  <section className="newsletter-section">
    <div className="container newsletter-content">
      <div className="newsletter-icon">
        <Icon name="envelope-open-text" />
      </div>
      <div className="newsletter-text">
        <h3>Join Our Newsletter</h3>
        <p>Get all latest information on events, sales and offers</p>
      </div>
      <form className="newsletter-form">
        <input type="email" placeholder="Your email address" />
        <button type="submit">Subscribe</button>
        <div className="newsletter-consent">
          <input type="checkbox" id="terms" />
          <label htmlFor="terms">
            I agree to the terms and conditions and the privacy policy
          </label>
        </div>
      </form>
    </div>
  </section>
);

const Footer = () => (
  <footer className="site-footer">
    <div className="container footer-content">
      <div className="footer-column">
        <h4>Contact Us</h4>
        <p>You Have Any Questions? Call Us 24x7</p>
        <a href="tel:+0010123456789" className="footer-phone">
          (+001) 0123-456-789
        </a>
        <address>
          Demo Store
          <br />
          1801 Zboncak Island Suite Street
          <br />
          Hampshire
          <br />
          New Paris, Colorado 90002
          <br />
          United States
        </address>
        <a href="mailto:demo.store@gmail.com" className="footer-email">
          demo.store@gmail.com
        </a>
        <h4>Follow Us</h4>
        <div className="social-icons">
          <a href="#">
            <Icon name="facebook-f" />
          </a>
          <a href="#">
            <Icon name="twitter" />
          </a>
          <a href="#">
            <Icon name="instagram" />
          </a>
          <a href="#">
            <Icon name="linkedin-in" />
          </a>
        </div>
      </div>
      <div className="footer-column">
        <h4>Products</h4>
        <ul>
          <li>
            <a href="#">Prices Drop</a>
          </li>
          <li>
            <a href="#">New Products</a>
          </li>
          <li>
            <a href="#">Best Sellers</a>
          </li>
        </ul>
      </div>
      <div className="footer-column">
        <h4>Our Company</h4>
        <ul>
          <li>
            <a href="#">Delivery</a>
          </li>
          <li>
            <a href="#">Legal Notice</a>
          </li>
          <li>
            <a href="#">Terms And Conditions Of Use</a>
          </li>
          <li>
            <a href="#">About Us</a>
          </li>
          <li>
            <a href="#">Secure Payment</a>
          </li>
          <li>
            <a href="#">Contact Us</a>
          </li>
          <li>
            <a href="#">Sitemap</a>
          </li>
          <li>
            <a href="#">Stores</a>
          </li>
        </ul>
      </div>
      <div className="footer-column">
        <h4>Trending Category</h4>
        <ul>
          <li>
            <a href="#">Cookware</a>
          </li>
          <li>
            <a href="#">Juicer</a>
          </li>
          <li>
            <a href="#">Mixer</a>
          </li>
          <li>
            <a href="#">Oven</a>
          </li>
          <li>
            <a href="#">Spatula</a>
          </li>
        </ul>
      </div>
    </div>
  </footer>
);

// --- THE FINAL PAGE COMPONENT THAT ASSEMBLES EVERYTHING ---
function KitchenStorePage() {
  return (
    <div className="kitchen-store-page">
      <Header />
      <TopBar />
      <MainNav />
      <Breadcrumbs />
      <div className="container page-body">
        <Sidebar />
        <MainContent />
      </div>
      <Newsletter />
      <Footer />
    </div>
  );
}

export default KitchenStorePage;
