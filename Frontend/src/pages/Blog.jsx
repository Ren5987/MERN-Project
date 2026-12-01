import React from "react";
import { Link } from "react-router-dom";
import { FaCalendarAlt, FaUser, FaTag } from "react-icons/fa";

const Blogs = () => {
  const featuredPost = {
    id: 1,
    title: "How to Choose the Best Products for Your Home",
    author: "Admin",
    date: "Jan 5, 2026",
    category: "Shopping Tips",
    excerpt:
      "Picking the right products can be confusing. Here are easy tips to help you compare quality, price, and reliability without getting overwhelmed.",
    readTime: "5 min read",
  };

  const posts = [
    {
      id: 2,
      title: "Top 10 Must-Have Gadgets in 2026",
      author: "Store Team",
      date: "Jan 3, 2026",
      category: "Tech",
      excerpt:
        "From smart home devices to everyday carry gadgets, here are ten items that can make your daily life smarter and more convenient.",
      readTime: "4 min read",
    },
    {
      id: 3,
      title: "How We Ensure Quality in Every Order",
      author: "Quality Control",
      date: "Dec 28, 2025",
      category: "Behind the Scenes",
      excerpt:
        "Get a peek into our quality check process and how we work with suppliers to make sure you receive only the best products.",
      readTime: "3 min read",
    },
    {
      id: 4,
      title: "Simple Ways to Save Money While Shopping Online",
      author: "Admin",
      date: "Dec 20, 2025",
      category: "Shopping Tips",
      excerpt:
        "Using wishlists, checking deals, and timing your purchases can save you more than you think. Here are some beginner-friendly strategies.",
      readTime: "6 min read",
    },
    {
      id: 5,
      title: "Fast Delivery: How Your Order Reaches You",
      author: "Logistics Team",
      date: "Dec 10, 2025",
      category: "Delivery",
      excerpt:
        "We work with reliable partners and smart routing systems to get your package delivered on time, every time.",
      readTime: "4 min read",
    },
    {
      id: 6,
      title: "Caring for Your Products So They Last Longer",
      author: "Support Team",
      date: "Nov 30, 2025",
      category: "Care Guide",
      excerpt:
        "Maintenance tips and simple care routines that can extend the life of your electronics, clothing, and more.",
      readTime: "5 min read",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-10 md:py-14 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="inline-block text-3xl md:text-5xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent px-8 py-4 border-4 border-indigo-200 rounded-2xl shadow-xl my-4">
            Our Blogs
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full mx-auto mt-3"></div>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-base md:text-lg">
            Read helpful tips, store updates, guides, and behind-the-scenes
            stories from our team. Stay informed and shop smarter.
          </p>
        </div>

        {/* Featured Post */}
        <section className="mb-12">
          <div className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl overflow-hidden border border-indigo-100 md:flex hover:shadow-3xl transition-shadow duration-300">

            {/* Left Side - Gradient Content */}
            <div className="md:w-1/2 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white p-6 md:p-8 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full translate-x-20 -translate-y-20"></div>
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-20 translate-y-20"></div>

              <div className="relative z-10 space-y-4">
                <span className="inline-block bg-white/20 backdrop-blur-sm text-white px-4 py-1.5 rounded-full text-sm font-bold">
                  ★ Featured
                </span>

                <h2 className="text-2xl md:text-3xl font-extrabold leading-tight">
                  {featuredPost.title}
                </h2>

                <p className="text-sm md:text-base text-white/90">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="relative z-10 mt-6 flex flex-wrap gap-4 text-sm text-white/90">
                <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <FaUser /> {featuredPost.author}
                </span>
                <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <FaCalendarAlt /> {featuredPost.date}
                </span>
                <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <FaTag /> {featuredPost.category}
                </span>
                <span className="inline-flex items-center bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  {featuredPost.readTime}
                </span>
              </div>
            </div>

            {/* Right Side - Content */}
            <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between">
              <p className="text-gray-600 leading-relaxed mb-6">
                Learn how to compare products, understand specifications, and
                make confident decisions while shopping online or offline. This
                guide is perfect for anyone who wants to avoid confusion and
                get the best value from every purchase.
              </p>

              <div className="flex justify-end">
                <Link
                  to="#"
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-2.5 px-6 rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                >
                  Read Full Article →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Blog List */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Latest Posts
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full mt-1"></div>
            </div>
            <span className="text-sm text-gray-400 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full border border-indigo-100">
              {posts.length} posts
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <article
                key={post.id}
                className="bg-white/80 backdrop-blur-sm border border-indigo-100 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:border-indigo-300 transition-all duration-300 group"
              >
                <div className="card-body p-6 flex flex-col">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 mb-3">
                    <span className="inline-flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-full">
                      <FaCalendarAlt /> {post.date}
                    </span>
                    <span className="inline-flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-full">
                      <FaUser /> {post.author}
                    </span>
                    <span className="inline-flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-full">
                      <FaTag /> {post.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-gray-600 flex-1 leading-relaxed text-sm">
                    {post.excerpt}
                  </p>

                  <div className="mt-4 flex justify-between items-center pt-4 border-t border-gray-100">
                    <Link
                      to="#"
                      className="font-bold text-indigo-600 hover:text-purple-600 transition-colors text-sm"
                    >
                      Read More →
                    </Link>
                    <span className="text-xs text-gray-400 bg-gray-50 px-3 py-1 rounded-full">
                      {post.readTime}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Blogs;