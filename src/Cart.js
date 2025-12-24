import React from "react";

const Cart = () => {
  const containerStyle = {
    minHeight: "100vh",
    backgroundColor: "#0F172A",
    color: "#E2E8F0",
    padding: "50px 20px",
    fontFamily: "Arial, sans-serif",
  };

  const titleStyle = {
    textAlign: "center",
    fontSize: "2rem",
    color: "#38BDF8",
    marginBottom: "30px",
  };

  const cartContainer = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "30px",
  };

  const itemCard = {
    backgroundColor: "#1E293B",
    padding: "20px",
    borderRadius: "10px",
    width: "280px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
    transition: "transform 0.2s, box-shadow 0.3s",
  };

  const handleHover = (e, isHovering) => {
    e.target.style.transform = isHovering ? "scale(1.03)" : "scale(1)";
    e.target.style.boxShadow = isHovering
      ? "0 6px 16px rgba(0,0,0,0.4)"
      : "0 4px 12px rgba(0,0,0,0.3)";
  };

  const imgStyle = {
    width: "100%",
    borderRadius: "8px",
    marginBottom: "15px",
  };

  const nameStyle = {
    fontSize: "1.2rem",
    marginBottom: "8px",
    color: "#F1F5F9",
  };

  const priceStyle = {
    fontSize: "1rem",
    marginBottom: "12px",
    color: "#94A3B8",
  };

  const btnStyle = {
    width: "100%",
    padding: "10px",
    backgroundColor: "#38BDF8",
    border: "none",
    borderRadius: "6px",
    color: "#0F172A",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "background-color 0.3s, transform 0.2s",
  };

  const handleBtnHover = (e, isHovering) => {
    e.target.style.backgroundColor = isHovering ? "#0EA5E9" : "#38BDF8";
    e.target.style.transform = isHovering ? "scale(1.05)" : "scale(1)";
  };

  const summaryStyle = {
    marginTop: "50px",
    textAlign: "center",
    backgroundColor: "#1E293B",
    padding: "25px",
    borderRadius: "10px",
    width: "300px",
    marginLeft: "auto",
    marginRight: "auto",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
  };

  const summaryTitle = {
    fontSize: "1.3rem",
    color: "#38BDF8",
    marginBottom: "10px",
  };

  const totalStyle = {
    fontSize: "1.1rem",
    marginBottom: "15px",
    color: "#E2E8F0",
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Your Shopping Cart 🛒</h1>

      <div style={cartContainer}>
        <div
          style={itemCard}
          onMouseEnter={(e) => handleHover(e, true)}
          onMouseLeave={(e) => handleHover(e, false)}
        >
          <img
            src="https://via.placeholder.com/250x150"
            alt="Product"
            style={imgStyle}
          />
          <h3 style={nameStyle}>Wireless Headphones</h3>
          <p style={priceStyle}>Price: ₹1,999</p>
          <button
            style={btnStyle}
            onMouseEnter={(e) => handleBtnHover(e, true)}
            onMouseLeave={(e) => handleBtnHover(e, false)}
          >
            Remove
          </button>
        </div>

        <div
          style={itemCard}
          onMouseEnter={(e) => handleHover(e, true)}
          onMouseLeave={(e) => handleHover(e, false)}
        >
          <img
            src="https://via.placeholder.com/250x150"
            alt="Product"
            style={imgStyle}
          />
          <h3 style={nameStyle}>Smart Watch</h3>
          <p style={priceStyle}>Price: ₹2,499</p>
          <button
            style={btnStyle}
            onMouseEnter={(e) => handleBtnHover(e, true)}
            onMouseLeave={(e) => handleBtnHover(e, false)}
          >
            Remove
          </button>
        </div>
      </div>

      <div style={summaryStyle}>
        <h2 style={summaryTitle}>Order Summary</h2>
        <p style={totalStyle}>Total: ₹4,498</p>
        <button
          style={btnStyle}
          onMouseEnter={(e) => handleBtnHover(e, true)}
          onMouseLeave={(e) => handleBtnHover(e, false)}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
