import React from "react";

export default function Button () {
  return (
    <div className="flex flex-col items-center space-y-6 mt-10 mb-10 ml-10">
      <button className="bg-blue-500 text-white rounded-2xl text-2xl px-4 py-2 hover:bg-blue-600">
        Click Me
      </button>
    </div>
  );
}