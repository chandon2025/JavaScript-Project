
import React from "react";

const Button = ({ label, type, onClick }) => {
  return (
    <button
      className={`calc-button ${type}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
};

export default Button;
