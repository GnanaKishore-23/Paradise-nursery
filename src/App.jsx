import React from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function App() {

  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/products");
  };

  return (
    <div className="landing-page">

      <h1>Welcome to Paradise Nursery</h1>

      <p>
        Paradise Nursery offers a wide range of beautiful indoor plants
        that bring freshness and greenery into your home. Our mission is
        to help people create a healthy and relaxing environment with
        nature.
      </p>

      <button onClick={handleClick}>
        Get Started
      </button>

    </div>
  );
}

export default App;