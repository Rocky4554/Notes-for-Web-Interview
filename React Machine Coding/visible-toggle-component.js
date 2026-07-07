import React, { useState } from "react";

function ToggleText() {
  const [isVisible, setIsVisible] = useState(false);

  const toggleText = () => {
    setIsVisible((prev) => !prev);
  };

  return (
    <div>
      <h2>Toggle Text Component</h2>

      <button onClick={toggleText}>
        {isVisible ? "Hide Text" : "Show Text"}
      </button>

      {isVisible && <p>This is the text that toggles visibility!</p>}
    </div>
  );
}

export default ToggleText;
