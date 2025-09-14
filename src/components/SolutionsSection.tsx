import { 
  CreditCard, 
  Users, 
  Cog, 
  BarChart3, 
  Cloud,
  ArrowRight 
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';

const solutions = [
  {
    icon: CreditCard,
    title: 'FinTech',
    description: 'Secure, scalable financial technology solutions that simplify transactions and enhance customer trust.',
    color: 'from-emerald-500 to-emerald-600',
    features: ['Payment Processing', 'Digital Banking', 'Compliance Systems', 'Risk Management']
  },
  {
    icon: Users,
    title: 'CRM',
    description: 'Intelligent customer relationship platforms tailored for growth and retention.',
    color: 'from-blue-500 to-blue-600',
    features: ['Customer Analytics', 'Sales Pipeline', 'Marketing Automation', 'Support Integration']
  },
  {
    icon: Cog,
    title: 'Automation',
    description: 'Streamlined processes to reduce cost, improve accuracy, and scale operations.',
    color: 'from-purple-500 to-purple-600',
    features: ['Workflow Automation', 'RPA Solutions', 'Process Optimization', 'AI Integration']
  },
  {
    icon: BarChart3,
    title: 'ERP',
    description: 'Integrated systems that drive efficiency and control across entire enterprises.',
    color: 'from-orange-500 to-orange-600',
    features: ['Resource Planning', 'Supply Chain', 'Financial Management', 'Analytics Dashboard']
  },
  {
    icon: Cloud,
    title: 'SaaS',
    description: 'Cloud-native, scalable applications for modern businesses.',
    color: 'from-green-500 to-green-600',
    features: ['Cloud Infrastructure', 'Multi-tenant Architecture', 'API Integration', 'Real-time Sync']
  }
];

export function SolutionsSection() {
  return (
    <section id="solutions" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="bg-gradient-to-r from-emerald-500 via-blue-600 to-purple-700 bg-clip-text text-transparent">Solutions</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Comprehensive technology solutions designed to transform your business operations 
            and drive sustainable growth in the digital age.
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 bg-white hover:-translate-y-2">
                <CardHeader>
                  <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${solution.color} w-fit mb-4`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-xl mb-2">{solution.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {solution.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {solution.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    variant="ghost" 
                    className="group-hover:text-purple-600 transition-colors p-0 h-auto"
                  >
                    Learn More 
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-emerald-500 via-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Business?</h3>
            <p className="text-emerald-100 mb-6 max-w-2xl mx-auto">
              Let's discuss how our solutions can be tailored to meet your specific business needs 
              and drive measurable results.
            </p>
            <Button 
              size="lg" 
              className="bg-white text-purple-600 hover:bg-gray-100"
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Schedule a Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}