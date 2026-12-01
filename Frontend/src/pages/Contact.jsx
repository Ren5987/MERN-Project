import React from "react";

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for contacting us!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-8 px-4 md:py-12">
      <div className="max-w-6xl mx-auto">
        
        {/* Title */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-5xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-3">
            📞 Contact Us
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto mb-4 rounded-full"></div>
          <p className="text-gray-600 max-w-2xl mx-auto font-medium text-sm md:text-base">
            Have questions or need support? Reach out to us using the details
            below or send us a message through the form.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">

          {/* Contact Info Card */}
          <div className="card bg-white/80 backdrop-blur-sm shadow-xl rounded-3xl border border-indigo-100 hover:shadow-2xl transition-shadow duration-300">
            <div className="card-body p-6 md:p-8">
              <h2 className="card-title text-2xl md:text-3xl font-extrabold text-gray-800 mb-4">
                🏢 Our Office
              </h2>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-indigo-600 text-xl">📍</span>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Address</p>
                    <p className="font-semibold text-gray-700">Lagankhel, Lalitpur</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-indigo-600 text-xl">📱</span>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Phone</p>
                    <p className="font-semibold text-gray-700">5560575</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-indigo-600 text-xl">✉️</span>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Email</p>
                    <p className="font-semibold text-gray-700">ourstore1223@evovle.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-indigo-600 text-xl">🌐</span>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Website</p>
                    <p className="font-semibold text-gray-700">www.ourstore.com</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl border border-indigo-100">
                <div className="flex items-start gap-2">
                  <span className="text-indigo-600">🕐</span>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Working Hours</p>
                    <p className="text-sm font-medium text-gray-700">
                      Sunday–Friday, 10:00 AM to 6:00 PM
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      We'll try our best to respond within 24 hours.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Card */}
          <div className="card bg-white/80 backdrop-blur-sm shadow-xl rounded-3xl border border-indigo-100 hover:shadow-2xl transition-shadow duration-300">
            <div className="card-body p-6 md:p-8">
              <h2 className="card-title text-2xl md:text-3xl font-extrabold text-gray-800 mb-4">
                ✉️ Send Us a Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-5">

                <div>
                  <label className="text-sm font-bold text-gray-700 block mb-2" htmlFor="email">
                    📧 Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="someone@something.com"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 outline-none bg-white/50 placeholder:text-gray-400"
                  />
                </div>

                <div>
                  <label className="text-sm font-bold text-gray-700 block mb-2" htmlFor="subject">
                    📝 Subject <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="subject"
                    type="text"
                    required
                    placeholder="How can we help you?"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 outline-none bg-white/50 placeholder:text-gray-400"
                  />
                </div>

                <div>
                  <label className="text-sm font-bold text-gray-700 block mb-2" htmlFor="message">
                    💬 Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 outline-none bg-white/50 placeholder:text-gray-400 resize-none"
                    placeholder="Write your message here..."
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-4 px-6 rounded-2xl hover:shadow-2xl hover:scale-105 transition-all duration-300 border-0 flex items-center justify-center gap-2"
                >
                  <span>🚀</span>
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Card - Find Us */}
        <div className="max-w-full mx-auto">
          <div className="card bg-white/80 backdrop-blur-sm shadow-xl rounded-3xl border border-indigo-100 hover:shadow-2xl transition-shadow duration-300">
            <div className="card-body p-6 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl text-indigo-600">📍</span>
                <h3 className="text-2xl font-extrabold text-gray-800">Find Us</h3>
              </div>
              
              <p className="text-gray-600 mb-4 font-medium">
                We are located at <span className="font-bold text-indigo-600">Lagankhel, Lalitpur</span>. 
                You can visit our store during working hours or contact us for directions.
              </p>
              
              <div className="h-48 rounded-2xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center border-2 border-dashed border-indigo-300 relative overflow-hidden">
                <div className="text-center">
                  <span className="text-4xl block mb-2">🗺️</span>
                  <p className="text-sm font-semibold text-indigo-600">Interactive Map</p>
                  <p className="text-xs text-gray-500 mt-1">Google Maps integration coming soon</p>
                </div>
                {/* Decorative elements */}
                <div className="absolute top-0 left-0 w-16 h-16 bg-indigo-200/30 rounded-full -translate-x-8 -translate-y-8"></div>
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-purple-200/30 rounded-full translate-x-12 translate-y-12"></div>
              </div>

              {/* Quick links */}
              <div className="flex flex-wrap gap-3 mt-4">
                <span className="badge bg-indigo-100 text-indigo-700 border-0 px-4 py-3 font-semibold">
                  📱 Call us
                </span>
                <span className="badge bg-purple-100 text-purple-700 border-0 px-4 py-3 font-semibold">
                  ✉️ Email us
                </span>
                <span className="badge bg-pink-100 text-pink-700 border-0 px-4 py-3 font-semibold">
                  💬 Live Chat
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer note */}
        <div className="text-center mt-8">
          <p className="text-xs text-gray-400">
            We value your feedback and look forward to hearing from you!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;