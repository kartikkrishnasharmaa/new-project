import React from "react";

const Login = () => {
  const containerStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "linear-gradient(135deg, #0f172a, #1e293b, #334155)",
    color: "#fff",
    fontFamily: "Arial, sans-serif",
  };

  const cardStyle = {
    backgroundColor: "#1E293B",
    padding: "40px 30px",
    borderRadius: "12px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
    width: "320px",
    textAlign: "center",
  };

  const titleStyle = {
    fontSize: "1.8rem",
    marginBottom: "20px",
    color: "#38BDF8",
    letterSpacing: "1px",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    border: "none",
    borderRadius: "6px",
    outline: "none",
    backgroundColor: "#334155",
    color: "#E2E8F0",
    fontSize: "1rem",
    transition: "background-color 0.3s",
  };

  const inputFocus = (e, isFocus) => {
    e.target.style.backgroundColor = isFocus ? "#475569" : "#334155";
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    marginTop: "15px",
    border: "none",
    borderRadius: "6px",
    backgroundColor: "#38BDF8",
    color: "#0F172A",
    fontSize: "1rem",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "background-color 0.3s, transform 0.2s",
  };

  const handleHover = (e, isHovering) => {
    e.target.style.backgroundColor = isHovering ? "#0EA5E9" : "#38BDF8";
    e.target.style.transform = isHovering ? "scale(1.05)" : "scale(1)";
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={titleStyle}>Login</h2>
        <form>
          <input
            type="email"
            placeholder="Email"
            style={inputStyle}
            onFocus={(e) => inputFocus(e, true)}
            onBlur={(e) => inputFocus(e, false)}
          />
          <input
            type="password"
            placeholder="Password"
            style={inputStyle}
            onFocus={(e) => inputFocus(e, true)}
            onBlur={(e) => inputFocus(e, false)}
          />
          <button
            type="submit"
            style={buttonStyle}
            onMouseEnter={(e) => handleHover(e, true)}
            onMouseLeave={(e) => handleHover(e, false)}
          >
            Sign In
          </button>
        </form>
        <p style={{ marginTop: "15px", fontSize: "0.9rem", color: "#94A3B8" }}>
          Don’t have an account?{" "}
          <a
            href="#"
            style={{ color: "#38BDF8", textDecoration: "none" }}
            onMouseEnter={(e) => (e.target.style.textDecoration = "underline")}
            onMouseLeave={(e) => (e.target.style.textDecoration = "none")}
          >
            Register
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
