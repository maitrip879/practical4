import React, { useState } from "react";

function ColorChanger() {
  const [color, setColor] = useState("white");

  const handleColorChange = (event) => {
    setColor(event.target.value);
  };

  return (
    <div
      style={{ backgroundColor: color }}
      className="flex min-h-screen items-center justify-center px-6 transition-colors duration-500"
    >
      <div className="w-full max-w-lg rounded-3xl bg-white/90 p-10 text-center shadow-2xl backdrop-blur-md">

        
        <div className="mb-5 text-6xl">
          🎨
        </div>

        <h1 className="text-4xl font-extrabold text-gray-800">
          Background Color Changer
        </h1>

        <p className="mt-3 text-gray-500">
          Select a color and watch the background change!
        </p>

        
        <div className="my-8 flex flex-col items-center">
          <label className="mb-3 font-semibold text-gray-700">
            Choose Your Color
          </label>

          <input
            type="color"
            value={color}
            onChange={handleColorChange}
            className="h-24 w-24 cursor-pointer rounded-full border-4 border-white shadow-lg"
          />
        </div>

        
        <div className="rounded-2xl bg-gray-100 p-5">
          <p className="text-sm font-medium uppercase tracking-wider text-gray-500">
            Selected Color
          </p>

          <p className="mt-2 text-2xl font-bold uppercase text-gray-800">
            {color}
          </p>

          
          <div
            style={{ backgroundColor: color }}
            className="mx-auto mt-4 h-12 w-12 rounded-full border-4 border-white shadow-md"
          ></div>
        </div>

      </div>
    </div>
  );
}

export default ColorChanger;