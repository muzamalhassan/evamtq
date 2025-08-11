import React from 'react';
import { Users, Target, Award, Lightbulb } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Award className="h-12 w-12" />,
      title: 'Expertise',
      description: 'Deep technical knowledge and years of experience in cutting-edge technologies'
    },
    {
      icon: <Target className="h-12 w-12" />,
      title: 'Quality',
      description: 'Commitment to delivering high-performance, reliable, and scalable solutions'
    },
    {
      icon: <Users className="h-12 w-12" />,
      title: 'Client-Focus',
      description: 'Understanding your unique needs and delivering solutions that exceed expectations'
    },
    {
      icon: <Lightbulb className="h-12 w-12" />,
      title: 'Innovation',
      description: 'Staying ahead of technology trends to provide you with competitive advantages'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-teal-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About EVAMTQ</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              We are a team of passionate developers, designers, and problem-solvers who create impactful digital products.
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Who We Are
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                EVAMTQ is a technology solutions provider dedicated to delivering innovative, scalable, and high-performance software solutions. We specialize in creating custom applications that are tailored to meet the unique needs and challenges of each client.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our team combines technical expertise with creative problem-solving to build digital products that not only meet current requirements but also scale with your business as it grows.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                From startups to enterprise organizations, we've helped businesses across various industries transform their operations through innovative technology solutions.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-teal-50 p-8 rounded-2xl">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                <p className="text-gray-700 leading-relaxed">
                  To empower businesses with innovative software solutions that enhance productivity, efficiency, and customer engagement while driving sustainable growth and digital transformation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These principles guide everything we do and shape how we work with our clients and partners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="bg-gradient-to-r from-blue-500 to-teal-500 text-white p-4 rounded-full inline-block mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Why Choose EVAMTQ?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="bg-blue-100 text-blue-600 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold">5+</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Years Experience</h3>
                <p className="text-gray-600">Proven track record of delivering successful projects</p>
              </div>
              <div className="text-center">
                <div className="bg-teal-100 text-teal-600 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold">50+</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Projects Completed</h3>
                <p className="text-gray-600">Successfully delivered solutions across various industries</p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 text-green-600 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold">24/7</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Support</h3>
                <p className="text-gray-600">Continuous support and maintenance for all our solutions</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;