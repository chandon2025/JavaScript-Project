
import React, { useState } from "react";
import Button from "./Button";

const Calculator = () => {
  const [display, setDisplay] = useState("0");
  const [previous, setPrevious] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waiting, setWaiting] = useState(false);

  const inputNumber = (number) => {
    if (waiting) {
      setDisplay(number);
      setWaiting(false);
    } else {
      setDisplay(display === "0" ? number : display + number);
    }
  };

  const inputDecimal = () => {
    if (waiting) {
      setDisplay("0.");
      setWaiting(false);
    } else if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  const clear = () => {
    setDisplay("0");
    setPrevious(null);
    setOperator(null);
    setWaiting(false);
  };

  const deleteLast = () => {
    if (waiting) return;
    setDisplay(display.length > 1 ? display.slice(0, -1) : "0");
  };

  const toggleSign = () => {
    setDisplay(String(Number(display) * -1));
  };

  const percentage = () => {
    setDisplay(String(Number(display) / 100));
  };

  const calculate = () => {
    if (operator === null || previous === null) return;

    const current = Number(display);
    let result;

    switch (operator) {
      case "+":
        result = previous + current;
        break;
      case "−":
        result = previous - current;
        break;
      case "×":
        result = previous * current;
        break;
      case "÷":
        result = current === 0 ? "Error" : previous / current;
        break;
      default:
        return;
    }

    setDisplay(
      typeof result === "number"
        ? String(Number(result.toPrecision(12)))
        : result
    );

    setPrevious(null);
    setOperator(null);
    setWaiting(true);
  };

  const chooseOperator = (nextOperator) => {
    const current = Number(display);

    if (operator && !waiting) {
      const prev = previous;
      let result;

      switch (operator) {
        case "+":
          result = prev + current;
          break;
        case "−":
          result = prev - current;
          break;
        case "×":
          result = prev * current;
          break;
        case "÷":
          result = current === 0 ? null : prev / current;
          break;
        default:
          break;
      }

      if (result === null) {
        setDisplay("Error");
        setPrevious(null);
        setOperator(null);
        setWaiting(true);
        return;
      }

      setDisplay(String(Number(result.toPrecision(12))));
      setPrevious(result);
    } else {
      setPrevious(current);
    }

    setOperator(nextOperator);
    setWaiting(true);
  };

  const buttons = [
    { label: "AC", type: "special", action: clear },
    { label: "DEL", type: "special", action: deleteLast },
    { label: "%", type: "special", action: percentage },
    { label: "÷", type: "operator", action: () => chooseOperator("÷") },

    { label: "7", action: () => inputNumber("7") },
    { label: "8", action: () => inputNumber("8") },
    { label: "9", action: () => inputNumber("9") },
    { label: "×", type: "operator", action: () => chooseOperator("×") },

    { label: "4", action: () => inputNumber("4") },
    { label: "5", action: () => inputNumber("5") },
    { label: "6", action: () => inputNumber("6") },
    { label: "−", type: "operator", action: () => chooseOperator("−") },

    { label: "1", action: () => inputNumber("1") },
    { label: "2", action: () => inputNumber("2") },
    { label: "3", action: () => inputNumber("3") },
    { label: "+", type: "operator", action: () => chooseOperator("+") },

    { label: "+/−", type: "special", action: toggleSign },
    { label: "0", action: () => inputNumber("0") },
    { label: ".", action: inputDecimal },
    { label: "=", type: "equal", action: calculate }
  ];

  return (
    <div className="calculator">
      <div className="calculator-header">
        <span>CALCULATOR</span>
        <span className="status-dot">●</span>
      </div>

      <div className="display">
        <div className="previous">
          {previous !== null ? `${previous} ${operator || ""}` : ""}
        </div>
        <div className="current">
          {display}
        </div>
      </div>

      <div className="button-grid">
        {buttons.map((btn, index) => (
          <Button
            key={index}
            label={btn.label}
            type={btn.type || "number"}
            onClick={btn.action}
          />
        ))}
      </div>

      <div className="calculator-footer">
        Made with React
      </div>
    </div>
  );
};

export default Calculator;
