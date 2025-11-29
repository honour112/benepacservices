import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Zap, Globe } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative w-full min-h-screen flex items-center justify-start overflow-hidden pt-16 group">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2070&auto=format&fit=crop" 
          alt="Industrial Engineer"
          className="w-full h-full object-cover object-[75%_center] md:object-center animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent/10 sm:via-white/70 sm:to-transparent/5"></div>
        <div className="absolute inset-0 bg-white/60 md:hidden"></div> 
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 md:py-20">
        <div className="max-w-xl lg:max-w-2xl">

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-[1.1] mb-6 tracking-tight opacity-0 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Powering <br />
            Ghana's Future
          </h1>

          <h2 className="text-xl md:text-2xl font-bold text-gray-700 mb-6 leading-tight opacity-0 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            Reliable Electrical and Telecom <br className="hidden md:block"/> Technical Services
          </h2>

          <p className="text-gray-600 text-lg md:text-xl leading-relaxed mb-10 max-w-lg font-medium opacity-0 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            Certified expertise, unmatched reliability, and a decade of international project experience.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
            <Link 
              to="/services"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 duration-200"
            >
              Explore Our Services
            </Link>
            <Link 
              to="/contact"
              className="group inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-gray-900 bg-white border-2 border-gray-100 rounded-lg hover:bg-gray-50 hover:border-gray-200 transition-all shadow-sm hover:shadow-md transform hover:-translate-y-1 duration-200"
            >
              Request a Quote
              <ArrowRight className="ml-2 h-5 w-5 text-gray-500 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

const PowerStats: React.FC = () => {
  return (
    <section className="w-full bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Why Clients Trust Us</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our commitment to excellence and safety makes us a leading force in Ghana's electrical and telecom sector.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="bg-white rounded-2xl p-10 shadow-lg hover:shadow-xl transition duration-300">
            <ShieldCheck className="w-14 h-14 text-primary-600 mb-6" />
            <h3 className="text-2xl font-bold mb-3">Certified & Accredited</h3>
            <p className="text-gray-600">All our engineers are fully certified, ensuring safe and compliant installations for every project.</p>
          </div>

          <div className="bg-white rounded-2xl p-10 shadow-lg hover:shadow-xl transition duration-300">
            <Zap className="w-14 h-14 text-primary-600 mb-6" />
            <h3 className="text-2xl font-bold mb-3">Rapid Project Delivery</h3>
            <p className="text-gray-600">We combine speed with precision—delivering high‑quality results without delays.</p>
          </div>

          <div className="bg-white rounded-2xl p-10 shadow-lg hover:shadow-xl transition duration-300">
            <Globe className="w-14 h-14 text-primary-600 mb-6" />
            <h3 className="text-2xl font-bold mb-3">International Experience</h3>
            <p className="text-gray-600">Our decade of overseas expertise brings world‑class standards to Ghanaian projects.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function HeroPage() {
  return (
    <>
      <Hero />
      <PowerStats />
    </>
  );
}

// --- Animated Timeline Section ---
export const Timeline = () => {
  const steps = [
    { year: "2014", title: "Company Founded", desc: "BENEPAC begins operations with a focus on electrical engineering." },
    { year: "2017", title: "Telecom Expansion", desc: "Introduced telecom tower servicing across Ghana and West Africa." },
    { year: "2020", title: "Major Partnerships", desc: "Collaborated with leading industrial and telecom companies." },
    { year: "2023", title: "Innovation & Growth", desc: "Scaled operations with advanced engineering technologies." }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">Our Journey</h2>

        <div className="relative border-l-4 border-primary-600 ml-6">
          {steps.map((step, index) => (
            <div key={index} className="mb-10 ml-6 opacity-0 animate-fade-in-up" style={{ animationDelay: `${index * 200}ms` }}>
              <div className="absolute w-5 h-5 bg-primary-600 rounded-full -left-3"></div>
              <h3 className="text-xl font-bold text-gray-900">{step.year}</h3>
              <p className="text-primary-600 font-semibold">{step.title}</p>
              <p className="text-gray-600 mt-1">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Partners Strip ---
export const PartnersStrip = () => {
  const logos = [1,2,3,4,5].map(i => `https://picsum.photos/200/80?random=${i}`);

  return (
    <section className="py-20 bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-10">Trusted by Industry Leaders</h2>
        <div className="flex items-center justify-center gap-10 flex-wrap opacity-0 animate-fade-in-up">
          {logos.map((logo, i) => (
            <img key={i} src={logo} alt="Partner Logo" className="h-14 w-auto grayscale hover:grayscale-0 transition-all duration-300 opacity-80 hover:opacity-100" />
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Summary of Services Section ---
export const ServicesSummary = () => {
  const items = [
    {
      title: "Electrical Engineering",
      text: "Industrial, commercial and residential electrical installations and maintenance."
    },
    {
      title: "Telecom Services",
      text: "Tower maintenance, RF systems, fibre installations and network optimization."
    },
    {
      title: "Project Management",
      text: "Complete oversight from planning to execution for engineering projects."
    },
    {
      title: "Technical Consultancy",
      text: "Professional advisory and technical auditing for complex projects."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">Summary of Our Expertise</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {items.map((item, index) => (
            <div key={index} className="p-6 bg-gray-50 rounded-xl shadow-sm border hover:shadow-lg transition-all opacity-0 animate-fade-in-up" style={{ animationDelay: `${index * 150}ms` }}>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
