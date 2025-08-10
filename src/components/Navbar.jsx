import React, { useState } from 'react';

const Navbar = () => {
  const [active, setActive] = useState('home');

  function onClickHandler(x) {
    setActive(x);
  }

  return (
    <div className='w-full px-35 py-5 flex justify-between items-center mb-4'>
      {/* Logo */}
      <img src="logo.png" alt="logo" />

      {/* Menu */}
      <div className='flex gap-4 text-gray-700'>
        <div 
          onClick={() => onClickHandler('home')} 
          className={`cursor-pointer ${active === 'home' ? 'border-b-2 border-black' : ''}`}
        >
          home
        </div>
        <div 
          onClick={() => onClickHandler('menu')} 
          className={`cursor-pointer ${active === 'menu' ? 'border-b-2 border-black' : ''}`}
        >
          menu
        </div>
        <div 
          onClick={() => onClickHandler('mobile-app')} 
          className={`cursor-pointer ${active === 'mobile-app' ? 'border-b-2 border-black' : ''}`}
        >
          mobile-app
        </div>
        <div 
          onClick={() => onClickHandler('contact-us')} 
          className={`cursor-pointer ${active === 'contact-us' ? 'border-b-2 border-black' : ''}`}
        >
          contact-us
        </div>
      </div>

      {/* Right Section */}
      <div className='flex gap-7 items-center'>
        <img src="search_icon.png" alt="search" />
        <div>
        <img src="basket_icon.png" alt="basket" className='position-relative' />
        <div className='min-w-2.5 min-h-2.5  bg-red-500 rounded-full absolute top-[-8px] right-[-8px]'></div>
        </div>
        <button className='rounded-full border-2 border-red px-6 bg-white text-gray-500 py-2'>
          Sign up
        </button>
      </div>
    </div>
  );
};

export default Navbar;
