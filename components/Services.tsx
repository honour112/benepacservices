import React, { useEffect, useRef, useState } from 'react';
import { 
  Zap, 
  Radio, 
  HardHat, 
  ChartBar,
  Shield,
  Wrench,
  Cpu,
  Package,
  Truck,
  CircuitBoard,
  CheckCircle2
} from 'lucide-react';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  delay: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon, delay }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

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

    if (ref.current) observer.observe(ref.current);
    return () => { if (ref.current) observer.unobserve(ref.current); };
  }, []);

  return (
    <div 
      ref={ref}
      className={`bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-primary-100 transition-all duration-700 group transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-primary-600 mb-6 group-hover:bg-primary-600 group-hover:text-white transition-all duration-300 transform group-hover:scale-110">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
};

const Services: React.FC = () => {
  const [heroVisible, setHeroVisible] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  const services = [
    { title: "Electrical Installations", description: "Industrial and domestic electrical solutions delivered with safety and precision.", icon: <Zap size={28} /> },
    { title: "Telecom Maintenance", description: "Expert servicing for telecom towers, fiber networks, and communication systems.", icon: <Radio size={28} /> },
    { title: "Project Management", description: "Planning, monitoring, and executing technical projects with guaranteed success.", icon: <ChartBar size={28} /> },
    { title: "Consultancy Services", description: "Technical audits, systems review, and engineering recommendations.", icon: <HardHat size={28} /> },
    { title: "Automation & Controls", description: "PLC, sensors, SCADA, and industrial automation engineering.", icon: <Cpu size={28} /> },
    { title: "Industrial Maintenance", description: "Preventive and corrective maintenance for manufacturing plants.", icon: <Wrench size={28} /> },
    { title: "Procurement & Supply", description: "Sourcing and delivery of certified engineering materials and equipment.", icon: <Package size={28} /> },
    { title: "Field Deployment", description: "Nationwide technical deployment, on-site support, and field operations.", icon: <Truck size={28} /> }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );

    if (heroRef.current) observer.observe(heroRef.current);
    return () => { if (heroRef.current) observer.unobserve(heroRef.current); };
  }, []);

  return (
    <div>

      {/* ---------------- HERO SECTION ---------------- */}
      <section
        ref={heroRef}
        className="relative h-[55vh] flex items-center justify-center text-white overflow-hidden"
      >
        <img
          src="https://images.unsplash.com/photo-1581092334826-1e7e2be1f7fd?auto=format&fit=crop&w=1470&q=80"
          alt="Engineering Background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>

        <div 
          className={`relative text-center px-6 transition-all duration-1000 ${
            heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h1 className="text-4xl md:text-5xl font-extrabold">
            Our Professional Services
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
            Delivering reliable engineering and technical excellence across multiple industries.
          </p>
        </div>
      </section>

      {/* ---------------- MAIN SERVICES GRID ---------------- */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} delay={index * 150} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- WHY CHOOSE US ---------------- */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-12">Why Choose Us</h2>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              "Certified engineering professionals with decades of cumulative experience.",
              "Rapid response team available for nationwide technical support.",
              "Proven track record with major companies across Ghana & West Africa."
            ].map((text, i) => (
              <div key={i} className="flex items-start gap-4">
                <CheckCircle2 className="text-primary-600 w-8 h-8" />
                <p className="text-gray-700 text-lg">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- COUNTERS SECTION ---------------- */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-4 text-center gap-8">
          {[
            { num: "10+", label: "Years Experience" },
            { num: "50+", label: "Companies Served" },
            { num: "200+", label: "Completed Projects" },
            { num: "5+", label: "Countries Reached" }
          ].map((stat, i) => (
            <div key={i}>
              <h3 className="text-4xl font-extrabold">{stat.num}</h3>
              <p className="text-gray-100 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- CTA SECTION ---------------- */}
      <section className="py-20 bg-gray-900 text-white text-center">
        <h2 className="text-3xl md:text-4xl font-bold">Ready to Work With Us?</h2>
        <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
          Contact us today for professional engineering, maintenance, and technical support.
        </p>
        <a 
          href="#contact"
          className="inline-block mt-8 px-8 py-4 bg-primary-600 hover:bg-primary-700 rounded-xl text-white text-lg font-semibold"
        >
          Get in Touch
        </a>
      </section>

    </div>
  );
};

export default Services;
