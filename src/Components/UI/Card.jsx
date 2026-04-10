import React from "react";

export default function Card() {
  return (
    <div className="flex flex-col items-center space-y-6 mt-10 mb-10 ml-10">
      <div className="max-w-sm rounded-2xl overflow-hidden shadow-lg p-4 bg-white">
        <h2 className="text-xl font-bold mb-2 text-gray-700">Tailwind Card</h2>
        <p className="text-gray-700 text-1xl">This is styled with utility classes.</p>
        <button className="mt-4 bg-blue-500 text-white text-1xl px-4 py-2 rounded-2xl">
          Learn More
        </button>
      </div>
    </div>
  );
}