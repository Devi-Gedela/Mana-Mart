import React, { useState } from "react";
import ReactDOM from "react-dom";


function BuyButton() {
  const [showMessage, setShowMessage] = useState(false);

  const handleBuy = () => {
    setShowMessage(true);
    setTimeout(() => setShowMessage(false), 2500);
  };

  return (
    <>
      <button className="buy-btn" onClick={handleBuy}>
        Buy
      </button>

      {showMessage &&
        // This portal attaches message to the document body so it always shows on top
        ReactDOM.createPortal(
          <div
            style={{
              position: "fixed",
              top: "20px",
              right: "20px",
              backgroundColor: "#4caf50",
              color: "white",
              padding: "12px 20px",
              borderRadius: "8px",
              boxShadow: "0 4px 10px rgba(0, 0, 0, 0.3)",
              fontWeight: "500",
              zIndex: 9999,
            }}
          >
            Order Confirmed ✅
          </div>,
          document.body
        )}
    </>
  );
}

export default BuyButton;
