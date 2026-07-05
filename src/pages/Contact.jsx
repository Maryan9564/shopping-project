import React from 'react';
// Waxaa laga saaray dhamaan astaamihii baraha bulshada ee errorka keenayay
import { MapPin, Phone, Mail, Send } from 'lucide-react';

import Navbar from "../components/Navbar";
import Approter from "../routes/Approter";

// Qaybta sawirka khariidada (Map)
// import mapImageSource from 'image_19c70b.png'; 

const Contact = () => {
  return (
    <>
      <Navbar />
      <div className="bg-gray-100 min-h-screen flex items-center justify-center font-sans p-6">
        <div className="w-full max-w-7xl bg-white shadow-lg rounded-xl overflow-hidden">
          <div className="flex flex-col md:flex-row">
            
            {/* Left Side: Contact Form */}
            <div className="w-full md:w-2/3 p-10 md:p-16">
              <h1 className="text-4xl font-extrabold text-gray-900 mb-6">Contact Us</h1>
              <p className="text-lg text-gray-700 mb-10 leading-relaxed max-w-xl">
                We'd love to hear from you! Have a question or need help? Fill out the form and we'll get back to you as soon as possible.
              </p>
              
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    placeholder="Enter your name"
                    className="w-full p-4 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-purple-300 focus:border-purple-500 transition"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    placeholder="Enter your email"
                    className="w-full p-4 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-purple-300 focus:border-purple-500 transition"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows="5"
                    placeholder="Type your message..."
                    className="w-full p-4 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-purple-300 focus:border-purple-500 transition resize-none"
                  />
                </div>
                
                <button
                  type="submit"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition duration-150 ease-in-out shadow-md"
                >
                  <Send size={18} className="transform rotate-[-45deg]" />
                  Send Message
                  <Send size={18} className="ml-1" />
                </button>
              </form>
            </div>
            
            {/* Right Side: Contact Info & Map */}
            <div className="w-full md:w-1/3 bg-gray-50 p-10 md:p-16 border-l border-gray-100 flex flex-col justify-between">
              
              <div className="space-y-10">
                <h2 className="text-2xl font-bold text-gray-900">Get In Touch</h2>
                
                <div className="space-y-8">
                  {/* Address */}
                  <div className="flex items-start gap-4">
                    <div className="bg-purple-100 p-3 rounded-full text-purple-600 shrink-0">
                      <MapPin size={22} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900">Address</h3>
                      <p className="text-gray-700 mt-1 leading-relaxed">
                        123 Main Street, Mogadishu,<br />
                        Somalia
                      </p>
                    </div>
                  </div>
                  
                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="bg-purple-100 p-3 rounded-full text-purple-600 shrink-0">
                      <Phone size={22} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900">Phone</h3>
                      <p className="text-gray-700 mt-1">
                        +252 61 2345678
                      </p>
                    </div>
                  </div>
                  
                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="bg-purple-100 p-3 rounded-full text-purple-600 shrink-0">
                      <Mail size={22} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900">Email</h3>
                      <p className="text-gray-700 mt-1">
                        support@shophub.com
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Map Section */}
              <div className="mt-12 rounded-xl overflow-hidden border border-gray-200 shadow-inner">
                <div className="relative aspect-[16/9]">
                  <img 
                    src={mapImageSource} 
                    alt="Location Map with Marker" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
            </div>
          </div>
          
          {/* Footer Label */}
          <div className="bg-white p-6 border-t border-gray-100 text-center">
            <span className="text-2xl font-bold tracking-tight text-purple-800 uppercase">
              CONTACT PAGE
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;