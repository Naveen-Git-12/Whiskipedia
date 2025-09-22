import React from "react";
import { useNavigate } from "react-router-dom";

function Homepage() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        position: "relative",
        backgroundImage: "url('https://t4.ftcdn.net/jpg/03/08/40/43/360_F_308404381_LqyMIXDPOR6Ut1TqE2cJRQdxomGsQegc.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Optional dark overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "rgba(0,0,0,0.4)",
          zIndex: 1,
        }}
      ></div>

      {/* Logo in top-left corner */}
      <img
        src="logoo.png"
        alt="Whiskipedia Logo"
        style={{
          position: "absolute",
          top: "-20px",
          left: "20px",
          height: "150px",
          zIndex: 2,
        }}
      />

      {/* Hero content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "3rem", fontWeight: "bold" }}>Welcome to Whiskipedia</h1>
        <p style={{ fontSize: "1.2rem", marginBottom: "20px" }}>
          Indulge in sweet inspirations and chocolate delights
        </p>
       <button
      style={{
        fontWeight: "bold",
        padding: "12px 30px",
        fontSize: "1.1rem",
        color: "#fff",                  // text color
        backgroundColor: "#D2691E",     // chocolate brown
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        transition: "all 0.3s ease",
      }}
      onMouseOver={e => e.currentTarget.style.backgroundColor = "#A0522D"} // darker chocolate on hover
      onMouseOut={e => e.currentTarget.style.backgroundColor = "#D2691E"}  // original color
      onClick={() => navigate("/recipes")} // navigate to Recipe Feed
    >
      Get Started
    </button>

      </div>
    </div>
  );
}

export default Homepage;
