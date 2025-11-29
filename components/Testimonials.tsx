import React, { useEffect, useRef, useState } from 'react';
import { Quote, Star } from 'lucide-react';

interface TestimonialProps {
  quote: string;
  author: string;
  role: string;
  company: string;
  delay: number;
}

const TestimonialCard: React.FC<TestimonialProps> = ({ quote, author, role, company, delay }) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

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

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) observer.unobserve(cardRef.current);
    };
  }, []);

  return (
    <div 
      ref={cardRef}
      className={`bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative group hover:shadow-xl transition-all duration-700 transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="absolute top-6 right-8 text-primary-100 group-hover:text-primary-50 transition-colors duration-300">
        <Quote size={64} fill="currentColor" className="opacity-50" />
      </div>
      
      <div className="relative z-10">
        <div className="flex gap-1 mb-6 text-yellow-400">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={18} fill="currentColor" />
          ))}
        </div>
        
        <p className="text-gray-600 italic mb-8 text-lg leading-relaxed relative">
          "{quote}"
        </p>
        
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-xl font-bold text-primary-700 uppercase">
            {author.charAt(0)}{author.split(' ')[1]?.charAt(0)}
          </div>
          <div>
            <h4 className="font-bold text-gray-900">{author}</h4>
            <p className="text-sm text-gray-500 font-medium">{role}, <span className="text-primary-600">{company}</span></p>
          </div>
        </div>
      </div>
    </div>
  );
};

const Testimonials: React.FC = () => {
  const [headerVisible, setHeaderVisible] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (headerRef.current) observer.observe(headerRef.current);
    return () => { if (headerRef.current) observer.unobserve(headerRef.current); };
  }, []);

  const testimonials = [
    {
      quote: "The team at BENEPAC demonstrated exceptional professionalism during our office complex rewiring. Their safety standards are world-class and the project was delivered on time.",
      author: "Daniel Amartey",
      role: "Facility Manager",
      company: "Golden Tulip Accra"
    },
    {
      quote: "We've relied on BENEPAC for our telecom mast maintenance for over three years. Their response time and technical know-how are impressive, keeping our downtime to an absolute minimum.",
      author: "Grace Boateng",
      role: "Regional Director",
      company: "Telecel Ghana"
    },
    {
      quote: "Their consultancy on our renewable energy integration project was invaluable. They helped us optimize our power consumption significantly, saving us operational costs.",
      author: "Michael Kyei",
      role: "CEO",
      company: "Mkyei Logistics"
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-white border-t border-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          ref={headerRef}
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 transform ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="text-primary-600 font-semibold tracking-wider uppercase text-sm">Testimonials</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-gray-900">
            Trusted by Industry Leaders
          </h2>
          <p className="mt-4 text-xl text-gray-600">
            Don't just take our word for it. Here's what our partners across Ghana have to say about our technical services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <TestimonialCard 
              key={index}
              {...item}
              delay={index * 200}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;