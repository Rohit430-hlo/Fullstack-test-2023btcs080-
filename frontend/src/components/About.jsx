import React from 'react';
import depData from '../assets/depData';

const About = () => {
  return (
    <div className="bg-gray-100 py-10 px-4">
      <div className="flex flex-col items-center text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
          OUR DEPARTMENT
        </h2>
        <div className="max-w-2xl">
          <p className="text-base md:text-lg text-gray-700 ">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam veritatis inventore tempore sed non ex voluptate
            impedit quas distinctio molestiae eius exercitationem dicta culpa in sunt laudantium quae, iure placeat aperiam ea.
            Deleniti nesciunt dolorum vel eos mollitia, velit blanditiis.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-6 text-gray-600 font-medium">
        <a href="#" className="text-red-500 transition underline">Batches</a>
        <a href="#" className="hover:text-red-500 transition">Faculty</a>
        <a href="#" className="hover:text-red-500 transition">CR</a>
        <a href="#" className="hover:text-red-500 transition">About</a>
      </div>

         <div className=" mt-14 flex flex-wrap justify-center gap-6">
        {depData.map((item, index) => (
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

export default About;