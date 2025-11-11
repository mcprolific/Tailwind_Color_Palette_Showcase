import React from "react";

const naijaShades = [
  { name: "Naija Green 50", hex: "#ECFDF5" },
  { name: "Naija Green 100", hex: "#D1FAE5" },
  { name: "Naija Green 200", hex: "#A7F3D0" },
  { name: "Naija Green 300", hex: "#6EE7B7" },
  { name: "Naija Green 400", hex: "#34D399" },
  { name: "Naija Green 500", hex: "#10B981" },
  { name: "Naija Green 600", hex: "#059669" },
  { name: "Naija Green 700", hex: "#047857" },
  { name: "Naija Green 800", hex: "#065F46" },
  { name: "Naija Green 900", hex: "#064E3B" },
];

const PaletteShowcase = () => {
  return (
    <div className="min-h-screen bg-green-10 py-10 px-5">
      <div >
        <h1 className="text-center text-xl font-extrabold text-green-900">Naija Color Spectrum 🇳🇬</h1>
        <p className=" text-center text-green-700 mt-3 mb-5">A modern showcase of Nigeria’s national colors.</p>
      </div>

      <div className="flex justify-center gap-8 flex-wrap">
        {naijaShades.map((shade, i) => (
          <div
            key={i}
            className="w-36 h-36 rounded-2xl shadow-lg hover:scale-105 transition-transform border border-gray-200"
            style={{ backgroundColor: shade.hex }}
          >
            <div className="p-4 text-center mt-12 bg-white/70 backdrop-blur-sm rounded-b-2xl">
              <p className="font-semibold text-gray-800">{shade.name}</p>
              <p className="text-xs text-gray-500">{shade.hex}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PaletteShowcase;
