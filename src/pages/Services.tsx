import React from 'react';
import { Code2, Smartphone, Globe, Database, Wrench, Bot, ShoppingCart, Coffee } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Code2 className="h-12 w-12" />,
      title: 'Custom Software Development',
      description: 'Tailored, secure, and scalable applications built specifically for your business requirements.',
      features: ['Enterprise Applications', 'API Development', 'System Integration', 'Custom Solutions']
    },
    {
      icon: <Wrench className="h-12 w-12" />,
      title: 'Software Maintenance',
      description: 'Keep your systems secure, updated, and running smoothly with our comprehensive maintenance services.',
      features: ['Security Updates', 'Performance Optimization', 'Bug Fixes', 'Technical Support']
    },
    {
      icon: <Smartphone className="h-12 w-12" />,
      title: 'Android Development',
      description: 'Modern, user-friendly mobile apps designed to engage your customers and drive business growth.',
      features: ['Native Android Apps', 'Material Design', 'Play Store Optimization', 'Performance Testing']
    },
    {
      icon: <Smartphone className="h-12 w-12" />,
      title: 'iOS Development',
      description: 'Sleek, high-performance iOS apps that provide exceptional user experiences on Apple devices.',
      features: ['Native iOS Apps', 'App Store Guidelines', 'iOS Design Patterns', 'Swift Development']
    },
    {
      icon: <Smartphone className="h-12 w-12" />,
      title: 'Flutter Development',
      description: 'Cross-platform mobile apps from a single codebase, reducing development time and costs.',
      features: ['Cross-Platform', 'Single Codebase', 'Fast Development', 'Native Performance']
    },
    {
      icon: <ShoppingCart className="h-12 w-12" />,
      title: 'Magento Development',
      description: 'E-commerce store creation, customization, and optimization for maximum sales and customer satisfaction.',
      features: ['Custom E-commerce', 'Payment Integration', 'Inventory Management', 'SEO Optimization']
    },
    {
      icon: <Database className="h-12 w-12" />,
      title: 'Database Management',
      description: 'Data security, performance optimization, and backup solutions to protect your valuable business data.',
      features: ['Database Design', 'Performance Tuning', 'Data Migration', 'Backup Solutions']
    },
    {
      icon: <Globe className="h-12 w-12" />,
      title: 'Frontend Web Development',
      description: 'Responsive, fast, and visually appealing websites that provide excellent user experiences.',
      features: ['Responsive Design', 'Modern Frameworks', 'Performance Optimization', 'Cross-Browser Compatibility']
    },
    {
      icon: <Coffee className="h-12 w-12" />,
      title: 'Java Development',
      description: 'Secure, enterprise-grade Java applications built for scalability and high performance.',
      features: ['Enterprise Java', 'Spring Framework', 'Microservices', 'High Performance']
    },
    {
      icon: <Bot className="h-12 w-12" />,
      title: 'Bolt.AI Integration & Automation',
      description: 'AI chatbots, workflow automation, and custom AI tools to streamline your business processes.',
      features: ['AI Chatbots', 'Process Automation', 'Machine Learning', 'Custom AI Solutions']
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-teal-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Comprehensive technology solutions designed to drive your business forward and achieve your digital transformation goals.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-start space-x-6">
                  <div className="bg-gradient-to-r from-blue-500 to-teal-500 text-white p-4 rounded-lg flex-shrink-0">
                    {service.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                    <div className="grid grid-cols-2 gap-3">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full"></div>
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Development Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We follow a proven methodology to ensure successful project delivery and client satisfaction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', description: 'Understanding your requirements and goals' },
              { step: '02', title: 'Planning', description: 'Creating detailed project roadmap and architecture' },
              { step: '03', title: 'Development', description: 'Building your solution with agile methodology' },
              { step: '04', title: 'Delivery', description: 'Testing, deployment, and ongoing support' }
            ].map((phase, index) => (
              <div key={index} className="text-center">
                <div className="bg-gradient-to-r from-blue-500 to-teal-500 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {phase.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{phase.title}</h3>
                <p className="text-gray-600">{phase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's discuss your project requirements and how we can help you achieve your business goals with innovative technology solutions.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center bg-gradient-to-r from-blue-500 to-teal-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
          >
            Contact Us Today
          </a>
        </div>
      </section>
    </div>
  );
};

export default Services;