import React from 'react';

const HeroSection = () => {
  return (
    <div className=" w-full h-screen bg-gray-100 flex flex-col justify-center items-center  px-4">
      <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-slate-700 shadow-black text-center">
        Welcome to My WORLD
      </h1>
      <p className="text-lg md:text-xl mb-6 text-center max-w-xl text-gray-600">
       Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium placeat repellat nobis commodi repellendus perferendis 
      </p>
      <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition duration-400">
        Click Me
      </button>
    </div>
  );
};

export default HeroSection;