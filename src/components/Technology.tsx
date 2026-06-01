import { Cpu, Zap, Database, Download } from 'lucide-react';

export default function Technology() {
  const features = [
    {
      icon: Cpu,
      title: 'Godot Engine',
      description: 'Built on a powerful open-source game engine optimized for 3D rendering and cross-platform deployment.',
    },
    {
      icon: Zap,
      title: 'Real-Time Rendering',
      description: 'Smooth, responsive 3D visualization with instant feedback during tooth examination and assessment.',
    },
    {
      icon: Database,
      title: 'Structured Evaluation',
      description: 'Robust scoring logic based on established OHI-S criteria ensures accurate and consistent assessment.',
    },
    {
      icon: Download,
      title: 'Offline Desktop Application',
      description: 'Standalone installation for Windows, macOS, and Linux with no internet connection required.',
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Technology & Innovation
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Built with modern tools for reliable, accessible dental education
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-cyan-500 mx-auto mt-6"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group flex gap-4 p-6 bg-gradient-to-br from-gray-50 to-teal-50/30 rounded-xl border border-gray-100 hover:border-teal-200 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-teal-100 to-cyan-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="relative">
            <div className="relative p-8 bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 rounded-3xl border-2 border-teal-100">
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Designed For</h3>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-6 bg-white rounded-xl border border-teal-100 text-center">
                    <div className="text-3xl mb-2">🎓</div>
                    <div className="font-semibold text-gray-900">Academic Use</div>
                    <div className="text-sm text-gray-600 mt-1">Educational institutions</div>
                  </div>
                  <div className="p-6 bg-white rounded-xl border border-teal-100 text-center">
                    <div className="text-3xl mb-2">🏥</div>
                    <div className="font-semibold text-gray-900">Clinical Training</div>
                    <div className="text-sm text-gray-600 mt-1">Practical skill building</div>
                  </div>
                  <div className="p-6 bg-white rounded-xl border border-teal-100 text-center">
                    <div className="text-3xl mb-2">💻</div>
                    <div className="font-semibold text-gray-900">Desktop Ready</div>
                    <div className="text-sm text-gray-600 mt-1">Offline capability</div>
                  </div>
                  <div className="p-6 bg-white rounded-xl border border-teal-100 text-center">
                    <div className="text-3xl mb-2">🔒</div>
                    <div className="font-semibold text-gray-900">Secure</div>
                    <div className="text-sm text-gray-600 mt-1">Privacy-focused design</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 bg-gradient-to-br from-teal-600 to-cyan-600 rounded-2xl text-white text-center">
          <p className="text-2xl font-semibold">
            Purpose-built for academic and clinical training environments
          </p>
        </div>
      </div>
    </section>
  );
}
