import React, { useState } from "react";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can integrate an API or email service here
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="bg-gray-50 min-h-screen py-29  px-4 md:px-8" style={{ backgroundImage: 'url("/images/bg.jpeg")', backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-green-700 mb-6">
          Contact Us
        </h1>
        <p className="text-gray-700 text-center mb-8">
          We'd love to hear from you! Whether you have a question about our products, delivery, or anything else, our team is ready to help.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block mb-1 font-medium">Name</label>
              <input
                type="text"
                name="name"
                className="w-full border border-gray-300 p-2 rounded-md"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-4">
              <label className="block mb-1 font-medium">Email</label>
              <input
                type="email"
                name="email"
                className="w-full border border-gray-300 p-2 rounded-md"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-4">
              <label className="block mb-1 font-medium">Message</label>
              <textarea
                name="message"
                rows="4"
                className="w-full border border-gray-300 p-2 rounded-md"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            {submitted && (
              <p className="text-green-600 text-sm mb-4">Thanks! We'll get back to you soon.</p>
            )}
            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-md"
            >
              Send Message
            </button>
          </form>
          <div className="flex flex-col justify-center">
            <h2 className="text-xl font-semibold text-green-600 mb-2">Contact Details</h2>
            <p className="text-gray-700 mb-2">
              📍 <strong>Address:</strong> 123 Fresh Avenue, City Market, Metro City
            </p>
            <p className="text-gray-700 mb-2">
              📞 <strong>Phone:</strong> +91 7276262178
            </p>
            <p className="text-gray-700 mb-2">
              📧 <strong>Email:</strong> support@dailybasket.com
            </p>
            <p className="text-gray-700 mt-4">
              Our support team is available <strong>Mon–Fri, 9AM–6PM</strong>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
