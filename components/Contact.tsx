import React, { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => { if (sectionRef.current) observer.unobserve(sectionRef.current); };
  }, []);

  return (
    <section id="contact" className="py-20 bg-gray-900 text-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          <div 
            className={`transition-all duration-1000 transform ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <span className="text-primary-500 font-semibold tracking-wider uppercase text-sm">Get in touch</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold mb-6">Start Your Project With Us</h2>
            <p className="text-gray-400 text-lg mb-10">
              Ready to power up your infrastructure? Request a quote today and let our experts guide you through the process.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4 group">
                <div className="bg-gray-800 p-3 rounded-lg flex-shrink-0 group-hover:bg-primary-600 transition-colors">
                  <Phone className="text-primary-500 group-hover:text-white w-6 h-6 transition-colors" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Phone</h3>
                  <p className="text-gray-400 font-mono text-sm sm:text-base">020 200 7100</p>
                  <p className="text-gray-400 font-mono text-sm sm:text-base">055 014 8015</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="bg-gray-800 p-3 rounded-lg flex-shrink-0 group-hover:bg-primary-600 transition-colors">
                  <Mail className="text-primary-500 group-hover:text-white w-6 h-6 transition-colors" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Email</h3>
                  <a href="mailto:benepactechnicalservices@gmail.com" className="text-gray-400 hover:text-white transition-colors break-all">
                    benepactechnicalservices@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="bg-gray-800 p-3 rounded-lg flex-shrink-0 group-hover:bg-primary-600 transition-colors">
                  <MapPin className="text-primary-500 group-hover:text-white w-6 h-6 transition-colors" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Office</h3>
                  <p className="text-gray-400">716 Mekobi Street, New Weija</p>
                  <p className="text-gray-400">Accra, Ghana</p>
                </div>
              </div>
            </div>
          </div>

          <div 
            className={`bg-white rounded-2xl p-6 sm:p-8 text-gray-900 transition-all duration-1000 delay-300 transform ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h3 className="text-2xl font-bold mb-6">Request a Quote</h3>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="group">
                  <label className="block text-sm font-medium text-gray-700 mb-1 group-focus-within:text-primary-600 transition-colors">First Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                    placeholder="John"
                  />
                </div>
                <div className="group">
                  <label className="block text-sm font-medium text-gray-700 mb-1 group-focus-within:text-primary-600 transition-colors">Last Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div className="group">
                <label className="block text-sm font-medium text-gray-700 mb-1 group-focus-within:text-primary-600 transition-colors">Email Address</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                  placeholder="john@company.com"
                />
              </div>

              <div className="group">
                <label className="block text-sm font-medium text-gray-700 mb-1 group-focus-within:text-primary-600 transition-colors">Service Required</label>
                <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-white">
                  <option>Electrical Installation</option>
                  <option>Telecom Maintenance</option>
                  <option>Project Management</option>
                  <option>Consultancy</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="group">
                <label className="block text-sm font-medium text-gray-700 mb-1 group-focus-within:text-primary-600 transition-colors">Message</label>
                <textarea 
                  rows={4} 
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                  placeholder="Tell us about your project..."
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-primary-600 text-white font-bold py-4 rounded-lg hover:bg-primary-700 transition-all duration-300 flex items-center justify-center gap-2 transform hover:-translate-y-1 shadow-md hover:shadow-lg"
              >
                Send Request
                <Send size={18} />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;