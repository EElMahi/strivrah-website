import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const testimonials = [
  {
    name: 'Sarah Johnson',
    title: 'CTO, FinanceFlow Solutions',
    content: 'Strivrah transformed our financial platform with their FinTech expertise. The scalable architecture they built has allowed us to handle 10x more transactions while maintaining security and compliance.',
    rating: 5,
    company: 'FinanceFlow Solutions'
  },
  {
    name: 'Michael Chen',
    title: 'VP of Operations, TechCorp Industries',
    content: 'The automation solutions Strivrah implemented reduced our operational costs by 40% and improved accuracy across all our processes. Their team\'s expertise is unmatched.',
    rating: 5,
    company: 'TechCorp Industries'
  },
  {
    name: 'Emily Rodriguez',
    title: 'Founder, GrowthLabs',
    content: 'Working with Strivrah\'s development team felt like having an extension of our own company. They delivered a custom CRM that perfectly fits our unique business needs.',
    rating: 5,
    company: 'GrowthLabs'
  },
  {
    name: 'David Park',
    title: 'Head of IT, Manufacturing Plus',
    content: 'The ERP system Strivrah built has given us complete visibility into our operations. The integration was seamless, and their ongoing support has been exceptional.',
    rating: 5,
    company: 'Manufacturing Plus'
  }
];

const caseStudies = [
  {
    title: 'Digital Banking Platform',
    industry: 'FinTech',
    result: '300% increase in user engagement',
    description: 'Built a comprehensive digital banking solution with advanced security features and real-time processing capabilities.',
    metrics: ['99.9% uptime', '2M+ transactions/day', 'SOC 2 compliant']
  },
  {
    title: 'Enterprise Automation Suite',
    industry: 'Manufacturing',
    result: '40% reduction in operational costs',
    description: 'Implemented end-to-end process automation across multiple facilities, improving efficiency and accuracy.',
    metrics: ['85% faster processing', '15+ integrated systems', '24/7 monitoring']
  },
  {
    title: 'Customer Intelligence Platform',
    industry: 'Retail',
    result: '250% improvement in customer retention',
    description: 'Developed an AI-powered CRM system that provides deep customer insights and personalized experiences.',
    metrics: ['Real-time analytics', '360° customer view', 'Predictive modeling']
  }
];

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Client <span className="bg-gradient-to-r from-emerald-500 via-blue-600 to-purple-700 bg-clip-text text-transparent">Success Stories</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            See how we've helped businesses transform their operations and achieve measurable results.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-0 bg-gradient-to-br from-gray-50 to-white hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <Quote className="h-8 w-8 text-purple-600 mr-3" />
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, starIndex) => (
                      <Star key={starIndex} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
                
                <blockquote className="text-gray-700 mb-6 leading-relaxed">
                  "{testimonial.content}"
                </blockquote>
                
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-purple-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-semibold">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-gray-600 text-sm">{testimonial.title}</div>
                    <div className="text-gray-500 text-sm">{testimonial.company}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Case Studies */}
        <div className="text-center mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
            Featured Case Studies
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <Card key={index} className="border-0 bg-gradient-to-br from-emerald-50 to-purple-50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 bg-gradient-to-r from-emerald-500 to-purple-600 text-white text-sm rounded-full">
                    {study.industry}
                  </span>
                </div>
                
                <h4 className="text-xl font-bold text-gray-900 mb-3">{study.title}</h4>
                <p className="text-gray-600 mb-4 leading-relaxed">{study.description}</p>
                
                <div className="bg-white rounded-lg p-4 mb-4">
                  <div className="text-2xl font-bold text-green-600 mb-1">{study.result}</div>
                </div>
                
                <div className="space-y-2">
                  {study.metrics.map((metric, metricIndex) => (
                    <div key={metricIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mr-3"></div>
                      {metric}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}