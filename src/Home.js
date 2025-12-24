import React from "react";

const Home = () => {
  const containerStyle = {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0F172A, #1E293B, #334155)",
    color: "#E2E8F0",
    fontFamily: "Arial, sans-serif",
    padding: "50px 20px",
  };

  const heroSection = {
    textAlign: "center",
    marginTop: "60px",
    marginBottom: "60px",
  };

  const titleStyle = {
    fontSize: "2.5rem",
    fontWeight: "bold",
    color: "#38BDF8",
    marginBottom: "15px",
  };

  const subtitleStyle = {
    fontSize: "1.2rem",
    color: "#CBD5E1",
    marginBottom: "25px",
  };

  const btnStyle = {
    backgroundColor: "#38BDF8",
    color: "#0F172A",
    padding: "12px 28px",
    border: "none",
    borderRadius: "6px",
    fontSize: "1rem",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "background-color 0.3s, transform 0.2s",
  };

  const handleBtnHover = (e, isHovering) => {
    e.target.style.backgroundColor = isHovering ? "#0EA5E9" : "#38BDF8";
    e.target.style.transform = isHovering ? "scale(1.05)" : "scale(1)";
  };

  const featureSection = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "30px",
    marginTop: "50px",
  };

  const cardStyle = {
    backgroundColor: "#1E293B",
    padding: "30px",
    borderRadius: "12px",
    width: "280px",
    textAlign: "center",
    boxShadow: "0 8px 18px rgba(0,0,0,0.4)",
    transition: "transform 0.3s, box-shadow 0.3s",
  };

  const handleCardHover = (e, isHovering) => {
    e.target.style.transform = isHovering ? "scale(1.05)" : "scale(1)";
    e.target.style.boxShadow = isHovering
      ? "0 10px 25px rgba(0,0,0,0.5)"
      : "0 8px 18px rgba(0,0,0,0.4)";
  };

  const cardTitle = {
    fontSize: "1.3rem",
    marginBottom: "10px",
    color: "#38BDF8",
  };

  const cardText = {
    fontSize: "1rem",
    color: "#94A3B8",
  };

  return (
    <div style={containerStyle}>
      {/* Hero Section */}
      <section style={heroSection}>
        <h1 style={titleStyle}>Welcome to MyShop 🛍️</h1>
        <p style={subtitleStyle}>
          Discover the latest products, best offers, and unbeatable prices!
        </p>
        <button
          style={btnStyle}
          onMouseEnter={(e) => handleBtnHover(e, true)}
          onMouseLeave={(e) => handleBtnHover(e, false)}
        >
          Shop Now
        </button>
      </section>

      {/* Features Section */}
      <section style={featureSection}>
        <div
          style={cardStyle}
          onMouseEnter={(e) => handleCardHover(e, true)}
          onMouseLeave={(e) => handleCardHover(e, false)}
        >
          <h3 style={cardTitle}>Fast Delivery 🚚</h3>
          <p style={cardText}>
            Get your orders delivered quickly and safely to your doorstep.
          </p>
        </div>

        <div
          style={cardStyle}
          onMouseEnter={(e) => handleCardHover(e, true)}
          onMouseLeave={(e) => handleCardHover(e, false)}
        >
          <h3 style={cardTitle}>Best Offers 💰</h3>
          <p style={cardText}>
            Enjoy discounts and deals you won’t find anywhere else.
          </p>
        </div>

        <div
          style={cardStyle}
          onMouseEnter={(e) => handleCardHover(e, true)}
          onMouseLeave={(e) => handleCardHover(e, false)}
        >
          <h3 style={cardTitle}>24/7 Support ☎️</h3>
          <p style={cardText}>
            Our customer service team is here to help you anytime.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
