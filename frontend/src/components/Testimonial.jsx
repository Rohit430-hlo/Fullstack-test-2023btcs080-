import React from 'react';
import data from '../assets/data';

const Testimonial = () => {
  return (
    <div className="w-full py-10 px-4 bg-gray-100">
      <h2 className="text-3xl font-bold text-center mb-8">Testimonials</h2>
      <div className="flex flex-wrap justify-center gap-6">
        {data.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg p-6 w-[250px] text-center"
          >
            <img
              className="h-[100px] w-[100px] rounded-full mx-auto mb-4 object-cover"
              src={item.image}
              alt={item.name}
            />
            <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
            <p className="text-gray-600 text-sm">{item.About}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonial;