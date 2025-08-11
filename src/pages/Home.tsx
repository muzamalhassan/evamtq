import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Smartphone, Globe, Database, Bot, Code2, ShoppingCart } from 'lucide-react';

const Home = () => {
  const services = [
    {
      icon: <Code2 className="h-8 w-8" />,
      title: 'Custom Software Development',
      description: 'Tailored solutions designed specifically for your business needs'
    },
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: 'Mobile App Development',
      description: 'Native iOS, Android, and cross-platform Flutter applications'
    },
    {
      icon: <ShoppingCart className="h-8 w-8" />,
      title: 'Magento Development',
      description: 'E-commerce solutions that drive sales and customer engagement'
    },
    {
      icon: <Database className="h-8 w-8" />,
      title: 'Database Management',
      description: 'Secure, optimized, and scalable database solutions'
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: 'Frontend Web Development',
      description: 'Modern, responsive websites that deliver exceptional user experiences'
    },
    {
      icon: <Bot className="h-8 w-8" />,
      title: 'AI & Automation',
      description: 'Intelligent solutions powered by Bolt.AI technology'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-teal-700 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Building Digital Solutions That{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-blue-300">
                Drive Your Success
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              We are a technology solutions provider dedicated to delivering innovative, scalable, and high-performance software solutions tailored to client needs.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center bg-gradient-to-r from-teal-500 to-blue-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
            >
              Get In Touch
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Key Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From custom software development to AI automation, we deliver comprehensive technology solutions that empower your business growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
              >
                <div className="bg-gradient-to-r from-blue-500 to-teal-500 text-white p-3 rounded-lg inline-block mb-4 group-hover:shadow-lg transition-shadow">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold text-lg group"
            >
              View All Services
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's discuss how our innovative software solutions can drive your success and take your business to the next level.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center bg-gradient-to-r from-blue-500 to-teal-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
          >
            Start Your Project
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;