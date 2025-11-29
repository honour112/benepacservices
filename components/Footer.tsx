import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Facebook, Twitter, Linkedin, MapPin, Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-950 text-gray-400 py-12 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <div className="text-white bg-primary-600 p-1.5 rounded-md group-hover:bg-primary-700 transition-colors">
                <Zap size={20} fill="currentColor" />
              </div>
              <span className="text-xl font-bold text-white">BENEPAC</span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed mb-6">
              Powering Ghana's future with reliable electrical and telecom technical services. Certified expertise you can trust.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-gray-900 rounded-full hover:bg-primary-600 hover:text-white transition-all">
                <Facebook size={16} />
              </a>
              <a href="#" className="p-2 bg-gray-900 rounded-full hover:bg-primary-600 hover:text-white transition-all">
                <Twitter size={16} />
              </a>
              <a href="#" className="p-2 bg-gray-900 rounded-full hover:bg-primary-600 hover:text-white transition-all">
                <Linkedin size={16} />
              </a>
            </div>
          </div>

          {/* Links Column */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-primary-500 transition-colors">Home</Link></li>
              <li><Link to="/services" className="hover:text-primary-500 transition-colors">Services</Link></li>
              <li><Link to="/about" className="hover:text-primary-500 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-primary-500 transition-colors">Request Quote</Link></li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li className="text-sm">Electrical Installations</li>
              <li className="text-sm">Telecom Maintenance</li>
              <li className="text-sm">Project Management</li>
              <li className="text-sm">Consultancy</li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary-600 mt-0.5 flex-shrink-0" />
                <span className="text-sm">716 Mekobi Street, New Weija, Accra, Ghana</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary-600 flex-shrink-0" />
                <span className="text-sm">020 200 7100</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary-600 flex-shrink-0" />
                <a href="mailto:benepactechnicalservices@gmail.com" className="text-sm hover:text-white transition-colors">benepactechnicalservices@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-900 text-center text-sm flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} BENEPAC Technical Services. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-gray-500">
            <a href="#" className="hover:text-gray-300">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;