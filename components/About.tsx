import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ShieldCheck, Rocket, Globe, Cpu, Wrench } from 'lucide-react';

const About: React.FC = () => {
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
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => { if (sectionRef.current) observer.unobserve(sectionRef.current); };
  }, []);

  return (
    <section id="about" className="py-20 bg-white overflow-hidden" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* MAIN ABOUT CONTENT */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* IMAGE SECTION */}
          <div 
            className={`w-full lg:w-1/2 relative transition-all duration-1000 transform ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
            }`}
          >
            <div className="absolute -top-4 -left-4 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
            <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
            
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
              <img 
                src="https://th.bing.com/th/id/OIP.E3GB9NbzAggbXsCqkiO71AHaE8?w=268&h=180&c=7&r=0&o=7&pid=1.7&rm=3" 
                alt="Technical Team" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 md:p-8">
                <p className="text-white font-bold text-lg">10+ Years of Excellence</p>
                <p className="text-gray-300 text-sm">Serving clients across Ghana & West Africa</p>
              </div>
            </div>
          </div>

          {/* TEXT SECTION */}
          <div 
            className={`w-full lg:w-1/2 transition-all duration-1000 delay-300 transform ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Why Choose BENEPAC?
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              In a rapidly developing industrial landscape, you need a partner who understands both local challenges and international standards. BENEPAC brings certified expertise and unmatched reliability to every project.
            </p>

            <ul className="space-y-4">
              {[
                "Certified Engineering Team",
                "24/7 Technical Support Reliability",
                "International Safety Compliance",
                "Cost-Effective Solutions"
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3 group">
                  <CheckCircle2 className="text-primary-600 w-6 h-6 flex-shrink-0 transition-transform group-hover:scale-110 group-hover:text-primary-500" />
                  <span className="text-gray-800 font-medium text-lg">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <div className="flex items-center gap-4">
                <div className="flex -space-x-4">
                  {[1, 2, 3].map((i) => (
                    <img 
                      key={i} 
                      className="w-12 h-12 rounded-full border-2 border-white object-cover transition-transform hover:scale-110 hover:z-10" 
                      src={`https://picsum.photos/100/100?random=${i}`} 
                      alt="Client" 
                    />
                  ))}
                </div>
                <div className="text-sm">
                  <p className="font-bold text-gray-900">Trusted by 50+ Companies</p>
                  <p className="text-gray-500">Join our network of satisfied partners.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MISSION & VISION */}
        <div className="mt-24 grid md:grid-cols-2 gap-12">
          <div className="p-8 bg-gray-50 rounded-2xl shadow-sm hover:shadow-md transition">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To provide world-class engineering and industrial solutions that empower businesses, enhance operational safety, 
              and support sustainable growth across West Africa.
            </p>
          </div>

          <div className="p-8 bg-gray-50 rounded-2xl shadow-sm hover:shadow-md transition">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To become the region’s most trusted engineering partner—recognized for innovation, reliability, and 
              outstanding customer service.
            </p>
          </div>
        </div>

        {/* CORE VALUES */}
        <div className="mt-24">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Our Core Values
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: ShieldCheck, title: "Integrity", text: "We operate with honesty, transparency, and accountability." },
              { icon: Rocket, title: "Innovation", text: "We embrace new technology and smart engineering practices." },
              { icon: Globe, title: "Global Standards", text: "Our processes align with world-recognized safety and quality codes." }
            ].map((value, idx) => (
              <div key={idx} className="p-8 bg-white shadow-md rounded-2xl hover:shadow-xl transition">
                <value.icon className="w-10 h-10 text-primary-600 mb-4" />
                <h4 className="font-bold text-xl mb-2">{value.title}</h4>
                <p className="text-gray-600">{value.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CAPABILITIES */}
        <div className="mt-24">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            What We Do
          </h3>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              { icon: Wrench, title: "Industrial Maintenance", text: "Reliable servicing for plants, factories, and heavy-duty equipment." },
              { icon: Cpu, title: "Automation & Controls", text: "Modern automation solutions that improve efficiency and safety." },
              { icon: Globe, title: "Procurement & Logistics", text: "Efficient sourcing and delivery of industrial-grade components." }
            ].map((item, idx) => (
              <div key={idx} className="p-8 bg-gray-50 rounded-2xl shadow hover:shadow-lg transition text-center">
                <item.icon className="w-12 h-12 text-primary-600 mx-auto mb-4" />
                <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                <p className="text-gray-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
