import React, { useContext } from "react";
import { Link } from "react-router-dom";
import {
  FaCheckCircle,
  FaTruck,
  FaTags,
  FaBoxOpen,
  FaHeadset,
  FaCreditCard,
} from "react-icons/fa";
import MyCarousel from "../components/MyCarousel";
import { MyThemeContext } from "../App";

const Homepage = () => {
  const theme = useContext(MyThemeContext);
  const isLight = theme === "LIGHT";

  const featureBullets = [
    "Curated, high-quality items from trusted vendors.",
    "Secure checkout & multiple payment options.",
    "Fast delivery and easy returns.",
    "Friendly support whenever you need help.",
  ];

  const quickServices = [
    {
      icon: <FaBoxOpen className="text-3xl text-indigo-600" />,
      title: "Quality Products",
      desc: "Carefully selected items so you always get great quality and durability.",
    },
    {
      icon: <FaTags className="text-3xl text-purple-600" />,
      title: "Attractive Prices",
      desc: "Fair pricing and exciting deals that give you more for your money.",
    },
    {
      icon: <FaTruck className="text-3xl text-pink-600" />,
      title: "Fast Delivery",
      desc: "Quick and reliable delivery straight to your doorstep.",
    },
    {
      icon: <FaHeadset className="text-3xl text-indigo-600" />,
      title: "24/7 Support",
      desc: "We're here to help with orders, queries, and anything in between.",
    },
  ];

  const stats = [
    { label: "Happy Customers", value: "5K+" },
    { label: "Products Listed", value: "1.2K+" },
    { label: "On-time Delivery", value: "98%" },
    { label: "Support Rating", value: "4.9/5" },
  ];

  return (
    <div
      className={`w-full ${
        isLight
          ? "bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 text-gray-900"
          : "bg-gradient-to-br from-gray-900 via-indigo-950 to-purple-950 text-gray-100"
      }`}
    >
      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-10 px-4 md:px-8 lg:px-12 py-10 md:py-16 lg:py-20">
        {/* LEFT: Hero Text */}
        <div className="lg:w-1/2 order-2 lg:order-1 space-y-5 md:space-y-6">
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 border border-indigo-200">
            <span className="w-2 h-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 animate-pulse" />
            Welcome to Our Store
          </span>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight">
            Your one-stop shop for
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"> quality</span> &amp;{" "}
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">value</span>.
          </h1>

          <p
            className={`text-base md:text-lg leading-relaxed ${
              isLight ? "text-gray-600" : "text-gray-300/80"
            }`}
          >
            Discover handpicked products, irresistible prices, and fast delivery
            — all designed to make your shopping experience smooth and enjoyable.
            From everyday essentials to special finds, we've got you covered.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-3 pt-1">
            <Link to="/contact" className="btn bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-0 rounded-full px-8 py-3 hover:shadow-2xl hover:scale-105 transition-all duration-300 font-bold">
              Contact Now
            </Link>
            <Link
              to="/products"
              className={`btn rounded-full px-8 py-3 font-semibold transition-all duration-300 hover:scale-105 ${
                isLight 
                  ? "bg-white/80 backdrop-blur-sm text-indigo-600 border-2 border-indigo-200 hover:bg-indigo-50 hover:border-indigo-400" 
                  : "bg-white/10 backdrop-blur-sm text-gray-100 border-2 border-gray-600 hover:bg-white/20 hover:border-indigo-400"
              }`}
            >
              Browse Products
            </Link>
          </div>

          {/* Feature bullets */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
            {featureBullets.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <FaCheckCircle className="mt-1 text-indigo-600 text-lg" />
                <p className="text-sm font-medium text-gray-700">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Carousel */}
        <div className="lg:w-1/2 order-1 lg:order-2 w-full">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-3 md:p-4 border border-indigo-100 hover:shadow-3xl transition-shadow duration-300">
            <MyCarousel />
          </div>
        </div>
      </section>

      {/* QUICK SERVICES PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 pb-12 md:pb-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              What We Offer
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full mt-2"></div>
            <p
              className={`mt-3 text-sm md:text-base ${
                isLight ? "text-gray-600" : "text-gray-300/90"
              }`}
            >
              The core services that make our store stand out: quality, pricing,
              delivery, and support — all tailored to you.
            </p>
          </div>
          <Link to="/services" className="btn bg-white/80 backdrop-blur-sm text-indigo-600 border-2 border-indigo-200 rounded-full px-6 hover:bg-indigo-50 hover:border-indigo-400 transition-all duration-300 font-semibold hover:scale-105">
            View All Services →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickServices.map((service, idx) => (
            <div
              key={idx}
              className="card bg-white/80 backdrop-blur-sm shadow-lg rounded-3xl border border-indigo-100 hover:shadow-2xl hover:scale-105 transition-all duration-300 hover:border-indigo-300 group"
            >
              <div className="card-body items-center text-center space-y-3 p-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="card-title text-lg md:text-xl font-extrabold text-gray-800">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {service.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STATS / WHY CHOOSE US */}
      <section className="bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 py-10 md:py-14">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Why Customers Love Us
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full mx-auto mt-2"></div>
            <p
              className={`mt-3 text-sm md:text-base ${
                isLight ? "text-gray-600" : "text-gray-300/90"
              }`}
            >
              From Lagankhel, Lalitpur to your doorstep — we focus on trust,
              reliability, and a smooth shopping experience.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {stats.map((item, idx) => (
              <div
                key={idx}
                className="bg-white/80 backdrop-blur-sm shadow-lg rounded-2xl border border-indigo-100 p-6 text-center hover:shadow-2xl hover:scale-105 transition-all duration-300 hover:border-indigo-300"
              >
                <div className="stat-title text-xs font-bold text-gray-400 uppercase tracking-wider">
                  {item.label}
                </div>
                <div className="stat-value text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT TEASER SECTION */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 py-10 md:py-14">
        <div className="card bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl border border-indigo-100 hover:shadow-3xl transition-shadow duration-300">
          <div className="card-body p-6 md:p-8 lg:p-10 md:flex md:items-center md:justify-between gap-8">
            <div className="space-y-3 md:space-y-4">
              <h2 className="card-title text-2xl md:text-3xl font-extrabold text-gray-800">
                💬 Need help or want to visit?
              </h2>
              <p
                className={`text-sm md:text-base ${
                  isLight ? "text-gray-600" : "text-gray-300/90"
                }`}
              >
                You can find us at <span className="font-bold text-indigo-600">Lagankhel, Lalitpur</span>.
                Call us at <span className="font-bold text-indigo-600">5560575</span> or email{" "}
                <span className="font-bold text-indigo-600">ourstore1223@evovle.com</span>.
              </p>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <p>We're available Sunday–Friday, 10:00 AM to 6:00 PM</p>
              </div>
              <p className="text-xs text-gray-400">
                We'll do our best to respond within 24 hours.
              </p>
            </div>

            <div className="mt-4 md:mt-0 flex flex-col gap-3 md:items-end">
              <Link to="/contact" className="btn bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-0 rounded-full px-8 py-3 hover:shadow-2xl hover:scale-105 transition-all duration-300 font-bold w-full md:w-auto">
                Go to Contact Page →
              </Link>
              <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                <FaCreditCard className="text-indigo-600" />
                <span>Secure payments & easy returns.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Decorative */}
      <div className="text-center py-6">
        <p className="text-xs text-gray-400">
          Made with love  | Your trusted shopping destination
        </p>
        <div className="flex justify-center gap-2 mt-2">
          <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
          <span className="w-2 h-2 rounded-full bg-purple-400"></span>
          <span className="w-2 h-2 rounded-full bg-pink-400"></span>
          <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
          <span className="w-2 h-2 rounded-full bg-purple-400"></span>
        </div>
      </div>
    </div>
  );
};

export default Homepage;