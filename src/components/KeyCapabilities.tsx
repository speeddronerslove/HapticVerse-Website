import { Box, Layers, Users, Award, Repeat, Monitor } from 'lucide-react';

export default function KeyCapabilities() {
  const capabilities = [
    {
      icon: Box,
      title: '3D Tooth Examination',
      description: 'Fully interactive 3D environment allowing students to rotate, zoom, and examine teeth from every perspective.',
    },
    {
      icon: Layers,
      title: 'Multi-Level Visualization',
      description: 'Realistic representation of debris, calculus, and stains with varying severity levels for comprehensive learning.',
    },
    {
      icon: Users,
      title: 'Dual Mode System',
      description: 'Separate Teacher Mode for case creation and Student Mode for assessment, ensuring role-based workflows.',
    },
    {
      icon: Award,
      title: 'Automated OHI-S Scoring',
      description: 'Intelligent evaluation engine that calculates scores and provides detailed feedback on assessment accuracy.',
    },
    {
      icon: Repeat,
      title: 'Practice Mode',
      description: 'Non-graded practice sessions enable students to build confidence and refine their diagnostic skills freely.',
    },
    {
      icon: Monitor,
      title: 'Standalone Application',
      description: 'Desktop application that runs offline, ensuring accessibility in clinical and classroom settings without internet dependency.',
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Key Capabilities
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive features designed for modern dental education
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-cyan-500 mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {capabilities.map((capability, index) => (
            <div
              key={index}
              className="group p-8 bg-white rounded-2xl border-2 border-gray-100 hover:border-teal-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex flex-col space-y-4">
                <div className="w-14 h-14 bg-gradient-to-br from-teal-100 to-cyan-100 rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <capability.icon className="w-7 h-7 text-teal-600" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-gray-900">{capability.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{capability.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
