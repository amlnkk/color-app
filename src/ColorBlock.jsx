import { useState, useEffect } from "react";

const COLORS = [
  { name: "Червоний", value: "#e74c3c" },
  { name: "Синій", value: "#3498db" },
  { name: "Зелений", value: "#2ecc71" },
  { name: "Фіолетовий", value: "#9b59b6" },
  { name: "Помаранчевий", value: "#e67e22" },
  { name: "Бірюзовий", value: "#1abc9c" },
];

function ColorBlock() {
  const [colorIndex, setColorIndex] = useState(0);

  const currentColor = COLORS[colorIndex];

  const changeColor = () => {
    setColorIndex((prev) => (prev + 1) % COLORS.length);
  };

  useEffect(() => {
    console.log("Поточний колір:", currentColor.name);
  }, [colorIndex]);

  return (
    <div className="color-block-wrapper">
      <div
        className="color-block"
        style={{ backgroundColor: currentColor.value }}
      />
      <p className="color-name">{currentColor.name}</p>
      <button className="color-btn" onClick={changeColor}>
        Змінити колір
      </button>
    </div>
  );
}

export default ColorBlock;
