import React, { useCallback, useState } from "react";
import { Helmet } from "react-helmet-async";
import { VideoChat } from "@/components/VideoChat";
import { RealtimeAgent } from "@/components/RealtimeAgent";

const Index = () => {
  const [active, setActive] = useState(false);
  const [agentSpeaking, setAgentSpeaking] = useState(false);

  const handleStart = useCallback(() => {
    setActive(true);
  }, []);

  const handleEnd = useCallback(() => {
    setActive(false);
  }, []);

  return (
    <>
      <Helmet>
        <title>Contact Us - Live Video Support | Oodles Technologies</title>
        <meta name="description" content="Get in touch with Oodles Technologies. Start a live video support call or send us a message." />
        <link rel="canonical" href="/contact" />
      </Helmet>

      {/* Navigation - Exact replica */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto ">
          <div className="flex justify-between items-center h-20">
            {/* Logo - Exact match */}
            <div className="flex  ">
              <div className="flex">
               <img className="object-contain h-20" src = "https://res.cloudinary.com/dbnivp7nr/image/upload/v1754971823/Screenshot_from_2025-08-12_09-17-39_uvheuw.png" alt="" /> 
              </div>
            </div>
            
            {/* Navigation Menu - Exact styling */}
            <div className="hidden md:flex items-center space-x-8">
              <div className="flex items-center space-x-1">
                <span className="text-gray-500 text-sm">Skills</span>
                <span className="text-gray-400 text-xs">▼</span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-gray-500 text-sm">Services</span>
                <span className="text-gray-400 text-xs">▼</span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-gray-500 text-sm">Solutions</span>
                <span className="text-gray-400 text-xs">▼</span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-gray-500 text-sm">Company</span>
                <span className="text-gray-400 text-xs">▼</span>
              </div>
              <span className="text-gray-500 text-sm">Portfolio</span>
              <span className="text-gray-500 text-sm">Blog</span>
              <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 text-sm font-medium rounded">
                Contact
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="bg-gray-100">
        {/* Hero Section - Exact replica of the layout */}
        <section className="bg-gray-100 ">
          <div className="">
            <div className="flex ">
              {/* Left Content */}
              <div className="  flex-[.4] px-12 py-14 flex flex-col gap-4">
                <h1 className="text-4xl font-normal text-gray-600 leading-tight">
                  Contact Us
                </h1>
                <div className="">
                  <p className="text-gray-600 text-2xl font-light">
                    Be in the realm of futuristic tech era!
                  </p>
                  <p className="text-gray-600 text-2xl font-light">
                    Let's begin now
                  </p>
                </div>
              </div>
              
              {/* Right Side - Professional team image placeholder */}
              <div className=" w-full h-full flex-[.6]">
                <img className="w-full h-full " src = "https://res.cloudinary.com/dbnivp7nr/image/upload/v1754971736/Screenshot_from_2025-08-12_09-33-01_hkciud.png" /> 
              </div>
            </div>
          </div>
        </section>

        {/* Live Video Support Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-light text-gray-800 mb-4">Live Video Support</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Experience instant support with our AI-powered live video chat. Speak naturally and get real-time assistance.
              </p>
            </div>
            
            <div className="grid gap-8 lg:grid-cols-2 max-w-6xl mx-auto">
              <VideoChat onStart={handleStart} onEnd={handleEnd} agentSpeaking={agentSpeaking} />
              <RealtimeAgent active={active} onSpeakingChange={setAgentSpeaking} />
            </div>
          </div>
        </section>

        {/* Request for Service Section - Exact replica */}
        <section className="py-16 bg-gray-100">
          <div className="max-w-7xl mx-auto px-6">
            {/* Exact heading match */}
            <div className="text-center mb-16">
              <h2 className="text-4xl font-light text-gray-700 leading-relaxed">
                Request for service
              </h2>
            </div>
            
            {/* Contact Form */}
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded shadow-sm p-12">
                <div className="grid gap-6 md:grid-cols-2">
                  {/* Name Field */}
                  <div className="space-y-2">
                    <label className="block text-sm text-gray-600 font-light">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-blue-500 transition-colors text-gray-700"
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  {/* Email Field */}
                  <div className="space-y-2">
                    <label className="block text-sm text-gray-600 font-light">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-blue-500 transition-colors text-gray-700"
                      placeholder="Enter your email"
                    />
                  </div>
                  
                  {/* Company Field */}
                  <div className="space-y-2">
                    <label className="block text-sm text-gray-600 font-light">
                      Company Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-blue-500 transition-colors text-gray-700"
                      placeholder="Enter your company name"
                    />
                  </div>
                  
                  {/* Phone Field */}
                  <div className="space-y-2">
                    <label className="block text-sm text-gray-600 font-light">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-blue-500 transition-colors text-gray-700"
                      placeholder="Enter your phone number"
                    />
                  </div>
                  
                  {/* Service Field */}
                  <div className="md:col-span-2 space-y-2">
                    <label className="block text-sm text-gray-600 font-light">
                      Service Required
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-blue-500 transition-colors text-gray-700">
                      <option value="">Select a service</option>
                      <option value="web-development">Web Development</option>
                      <option value="mobile-app">Mobile App Development</option>
                      <option value="ai-ml">AI/ML Solutions</option>
                      <option value="cloud-services">Cloud Services</option>
                      <option value="consulting">Technology Consulting</option>
                    </select>
                  </div>
                  
                  {/* Message Field */}
                  <div className="md:col-span-2 space-y-2">
                    <label className="block text-sm text-gray-600 font-light">
                      Project Details *
                    </label>
                    <textarea
                      rows="6"
                      className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-blue-500 transition-colors text-gray-700 resize-none"
                      placeholder="Tell us about your project requirements, timeline, and any specific needs..."
                    ></textarea>
                  </div>
                  
                  {/* Submit Button */}
                  <div className="md:col-span-2 pt-4">
                    <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-normal py-4 px-8 transition-colors">
                      Send Request
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center space-x-1 mb-6">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">∞</span>
                </div>
                <span className="text-lg">
                  <span className="text-blue-400">oodles</span><span className="text-gray-300">Technologies</span>
                </span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md leading-relaxed font-light">
                Pioneering the future of technology with innovative solutions that transform businesses and drive digital excellence.
              </p>
            </div>
            <div>
              <h3 className="font-medium mb-4 text-white">Services</h3>
              <ul className="space-y-2 text-sm">
                <li className="text-gray-400 hover:text-white cursor-pointer">Web Development</li>
                <li className="text-gray-400 hover:text-white cursor-pointer">Mobile Apps</li>
                <li className="text-gray-400 hover:text-white cursor-pointer">AI Solutions</li>
                <li className="text-gray-400 hover:text-white cursor-pointer">Cloud Services</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-4 text-white">Contact</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>+1 (555) 123-4567</li>
                <li>hello@oodles.com</li>
                <li>New Delhi, India</li>
                <li>24/7 Support</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-400 text-sm">&copy; 2024 Oodles Technologies. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Index;