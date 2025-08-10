import React, { useState } from 'react';
import { menu_list } from '../assets/assets';

const A = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  return (
    <div className="top-0 left-0 pt-8 pl-33 mb-10">
      {/* Heading */}
      <div >
        <h1 className="font-medium text-3xl mb-[20px]">Explore our menu</h1>
        <p className="w-[48%]">
          Choose from a diverse menu featuring a delectable. Our mission is to
          satisfy your craving and elevate your dining experience, one delicious
          meal at a time.
        </p>
      </div>

      {/* Scrollable Menu List */}
      <div className="top-0 left-0 pt-8 pl-33px mb-10 flex justify-between overflow-x-scroll">
        {menu_list.map((item, index) => {
          return (
            <div
              key={index}
              className="flex flex-col items-center cursor-pointer"
              onClick={() => setSelectedIndex(index)}
            >
              <img
                src={item.menu_image}
                alt={item.menu_name}
                className={`w-20 h-20 rounded-full p-1 transition 
                  ${
                    selectedIndex === index
                      ? 'border-4 border-orange-500'
                      : 'border-2 border-transparent'
                  }`}
              />
              <p>{item.menu_name}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default A;
