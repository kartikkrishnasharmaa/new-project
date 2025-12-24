import React from "react";

const Footer = () => {
  const footerStyle = {
    backgroundColor: "#1E293B",
    color: "#E2E8F0",
    padding: "40px 20px",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "15px",
    marginTop: "40px",
  };

  const linkContainerStyle = {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    justifyContent: "center",
  };

  const linkStyle = {
    color: "#E2E8F0",
    textDecoration: "none",
    fontSize: "1rem",
    transition: "color 0.3s",
  };

  const linkHover = (e, isHovering) => {
    e.target.style.color = isHovering ? "#38BDF8" : "#E2E8F0";
  };

  const lineStyle = {
    width: "80%",
    height: "1px",
    backgroundColor: "#334155",
    margin: "10px 0",
  };

  const copyStyle = {
    fontSize: "0.9rem",
    color: "#94A3B8",
  };

  return (
    <footer style={footerStyle}>
      <div style={linkContainerStyle}>
        <a
          href="#"
          style={linkStyle}
          onMouseEnter={(e) => linkHover(e, true)}
          onMouseLeave={(e) => linkHover(e, false)}
        >
          About Us
        </a>
        <a
          href="#"
          style={linkStyle}
          onMouseEnter={(e) => linkHover(e, true)}
          onMouseLeave={(e) => linkHover(e, false)}
        >
          Contact
        </a>
        <a
          href="#"
          style={linkStyle}
          onMouseEnter={(e) => linkHover(e, true)}
          onMouseLeave={(e) => linkHover(e, false)}
        >
          Privacy Policy
        </a>
        <a
          href="#"
          style={linkStyle}
          onMouseEnter={(e) => linkHover(e, true)}
          onMouseLeave={(e) => linkHover(e, false)}
        >
          Terms of Service
        </a>
      </div>

      <div style={lineStyle}></div>

      <p style={copyStyle}>
        © {new Date().getFullYear()} MyShop. All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
