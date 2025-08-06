import React from "react";

const AboutUs = () => {
  return (
    <div
      className=" min-h-screen py-18 px-4 md:px-8"
      style={{ backgroundImage: 'url("/images/bg.jpeg")', backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="max-w-5xl   mx-auto bg-white shadow-md rounded-lg p-8 bg-opacity-90">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-green-700 mb-6">
          About Daily Basket
        </h1>
        <p className="text-gray-700 text-lg mb-6">
          Welcome to <span className="font-semibold">Daily Basket</span> — your trusted online grocery store committed to making your shopping experience simple, fresh, and affordable. From farm-fresh produce to daily essentials, we bring everything you need right to your doorstep.
        </p>
        <h2 className="text-2xl font-semibold text-green-600 mb-4">Our Mission</h2>
        <p className="text-gray-700 mb-6">
          At Daily Basket, our mission is to simplify grocery shopping by offering a wide range of high-quality products with transparent pricing and reliable delivery. We believe in supporting local farmers, promoting sustainability, and saving your valuable time.
        </p>
        <h2 className="text-2xl font-semibold text-green-600 mb-4">Why Choose Us?</h2>
        <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
          <li>Fresh produce sourced daily from local farms</li>
          <li>Fast and reliable home delivery</li>
          <li>Easy online ordering and secure payments</li>
          <li>Dedicated customer support ready to help you</li>
        </ul>
        <h2 className="text-2xl font-semibold text-green-600 mb-4">Meet Our Team</h2>
        <p className="text-gray-700 mb-6">
          Our passionate team of food enthusiasts, logistics experts, and customer care professionals work together to bring you the best grocery shopping experience.
        </p>
        {/* Uncomment this if needed */}
        {/* <div className="flex justify-center">
          <button className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-6 rounded-lg transition duration-200">
            Contact Us
          </button>
        </div> */}
      </div>
    </div>
  );
};

export default AboutUs;
