import { Target, Eye, Award, Globe } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span className="bg-gradient-to-r from-emerald-500 via-blue-600 to-purple-700 bg-clip-text text-transparent">Strivrah</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Empowering Growth Through Technology. Where Innovation Meets Execution.
          </p>
        </div>

        {/* Company Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Transforming Businesses Through Intelligence
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Strivrah is a forward-thinking technology company dedicated to transforming businesses 
              through intelligent digital solutions and top-tier IT services. With expertise spanning 
              FinTech, CRM, Automation, ERP, SaaS, and custom application development, we help 
              organizations unlock new opportunities and achieve measurable growth.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our solutions are designed to be scalable, secure, and intelligent, enabling businesses 
              to thrive in a digital-first world. We believe in building long-lasting partnerships 
              based on trust, excellence, and innovation.
            </p>
          </div>
          
          <div className="lg:pl-8">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1726137065539-1aa2cb315e80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwaW5ub3ZhdGlvbiUyMGRpZ2l0YWwlMjB0cmFuc2Zvcm1hdGlvbnxlbnwxfHx8fDE3NTc4NjExMTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Technology innovation and digital transformation"
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Vision */}
          <Card className="border-0 bg-gradient-to-br from-emerald-50 to-emerald-100 hover:shadow-lg transition-shadow">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="flex-shrink-0 w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center mr-4">
                  <Eye className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                "To become a global leader in technology-driven transformation, enabling businesses 
                to scale, innovate, and thrive in a digital-first world."
              </p>
            </CardContent>
          </Card>

          {/* Mission */}
          <Card className="border-0 bg-gradient-to-br from-purple-50 to-purple-100 hover:shadow-lg transition-shadow">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center mr-4">
                  <Target className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                "At Strivrah, our mission is to deliver cutting-edge solutions and world-class services 
                in FinTech, CRM, Automation, ERP, SaaS, and IT development. We strive to empower 
                organizations with agile, scalable, and intelligent technologies while building 
                long-lasting partnerships based on trust, excellence, and innovation."
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Values/Principles */}
        <div className="text-center mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
            What Drives Us
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Excellence</h4>
              <p className="text-gray-600 text-sm">Delivering world-class solutions with uncompromising quality standards.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Innovation</h4>
              <p className="text-gray-600 text-sm">Continuously pushing boundaries with cutting-edge technology solutions.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-white" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Partnership</h4>
              <p className="text-gray-600 text-sm">Building long-lasting relationships based on trust and mutual success.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-violet-500 to-violet-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="h-8 w-8 text-white" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Transparency</h4>
              <p className="text-gray-600 text-sm">Open communication and clear processes in every client interaction.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}