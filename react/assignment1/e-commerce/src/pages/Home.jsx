import React from 'react';

const Home = () => {
  return (
    <section className="relative bg-green-50 py-16">
      <div className="max-w-6xl mx-auto px-6 md:px-0 flex flex-col md:flex-row items-center gap-12">
        
        {/* Text Block */}
        <div className="md:w-1/2">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-[#342516] leading-tight">
            Groceries <span className="text-green-700">that stay fresh,</span><br /> straight to your shelves.
          </h1>
          <p className="text-lg text-gray-800 mb-6">
            Get the freshest groceries delivered right to your door — handpicked, packed with care, and always farm-fresh!
          </p>
          <a
            href="/shop"
            className="inline-block bg-green-700 text-white font-semibold py-3 px-6 rounded-md hover:bg-green-800 transition duration-300"
          >
            Shop Now
          </a>
        </div>

        {/* Image Block */}
        <div className="md:w-1/2 flex justify-center relative">
          <div className="absolute w-72 h-72 md:w-96 md:h-96 bg-white/30 rounded-full blur-2xl z-0"></div>
          <img
            src="/images/basket.png"
            alt="Grocery Basket"
            className="relative z-10 max-w-sm md:max-w-md w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default Home;
