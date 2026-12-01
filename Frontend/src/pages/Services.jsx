import React from "react";
import {
  FaTruck,
  FaTags,
  FaHeadset,
  FaHandshake,
  FaShieldAlt,
  FaBoxOpen,
  FaRecycle,
  FaCreditCard,
} from "react-icons/fa";

const Services = () => {
  const services = [
    {
      title: "Quality Products",
      desc: "We carefully select and verify every product to ensure excellent quality and durability.",
      icon: <FaBoxOpen className="text-4xl text-indigo-600" />,
    },
    {
      title: "Attractive Prices",
      desc: "Get the best value for your money with affordable pricing and great discounts.",
      icon: <FaTags className="text-4xl text-purple-600" />,
    },
    {
      title: "Fast Delivery",
      desc: "We ensure quick and reliable delivery so your products reach you on time.",
      icon: <FaTruck className="text-4xl text-pink-600" />,
    },
    {
      title: "24/7 Customer Support",
      desc: "Our friendly support team is here to help you anytime via phone or chat.",
      icon: <FaHeadset className="text-4xl text-indigo-600" />,
    },
    {
      title: "Secure Payments",
      desc: "Multiple payment options protected with strong encryption and security.",
      icon: <FaCreditCard className="text-4xl text-purple-600" />,
    },
    {
      title: "Easy Returns & Exchange",
      desc: "Not satisfied with your order? Enjoy hassle-free returns and exchanges.",
      icon: <FaRecycle className="text-4xl text-pink-600" />,
    },
    {
      title: "Trusted & Reliable",
      desc: "We believe in honesty and transparency — your trust means everything.",
      icon: <FaHandshake className="text-4xl text-indigo-600" />,
    },
    {
      title: "Warranty & Guarantee",
      desc: "Many of our products come with warranty coverage for your peace of mind.",
      icon: <FaShieldAlt className="text-4xl text-purple-600" />,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-12 md:py-20 px-4">
      
      {/* Heading */}
      <div className="text-center mb-12 max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
          Our Services
        </h1>
        <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full mx-auto mt-3"></div>

        <p className="text-gray-600 mt-6 text-base md:text-lg leading-relaxed">
          At <span className="font-bold text-indigo-600">Our Store</span>, we don't just sell
          products — we provide a complete shopping experience that is safe,
          convenient, affordable, and reliable. Our goal is to make sure you
          enjoy every step of your shopping journey with us.
        </p>
      </div>

      {/* Service Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {services.map((service, i) => (
          <div
            key={i}
            className="group bg-white/80 backdrop-blur-sm shadow-lg rounded-2xl border border-indigo-100 hover:shadow-2xl hover:scale-105 transition-all duration-300 hover:border-indigo-300"
          >
            <div className="card-body items-center text-center p-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h2 className="card-title text-lg font-extrabold text-gray-800 mt-3 group-hover:text-indigo-600 transition-colors">
                {service.title}
              </h2>
              <p className="text-sm text-gray-500 leading-relaxed">
                {service.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Closing Section */}
      <div className="text-center max-w-4xl mx-auto mt-12">
        <div className="bg-white/60 backdrop-blur-sm rounded-3xl border border-indigo-100 p-8 md:p-10 shadow-lg">
          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            We are constantly improving our services to give you the best
            experience possible. Thank you for choosing{' '}
            <span className="font-bold text-indigo-600">Our Store</span>. Your satisfaction is
            our priority.
          </p>
          
          {/* Decorative Stats */}
          <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200">
            <div>
              <p className="text-2xl font-black text-indigo-600">5K+</p>
              <p className="text-xs text-gray-500">Happy Customers</p>
            </div>
            <div>
              <p className="text-2xl font-black text-purple-600">98%</p>
              <p className="text-xs text-gray-500">Satisfaction Rate</p>
            </div>
            <div>
              <p className="text-2xl font-black text-pink-600">24/7</p>
              <p className="text-xs text-gray-500">Support Available</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;