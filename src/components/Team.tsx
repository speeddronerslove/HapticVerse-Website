import { Code, Palette, Search, Users } from 'lucide-react';

export default function Team() {
  const roles = [
    {
      icon: Code,
      role: 'Development',
      description: 'Software architecture and 3D simulation implementation',
    },
    {
      icon: Palette,
      role: 'Design',
      description: 'User interface and 3D model visualization',
    },
    {
      icon: Search,
      role: 'Research',
      description: 'Clinical validation and educational methodology',
    },
    {
      icon: Users,
      role: 'Faculty Advisors',
      description: 'Academic guidance and curriculum integration',
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Project Team
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A collaborative effort in dental education innovation
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-cyan-500 mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {roles.map((item, index) => (
            <div
              key={index}
              className="p-6 bg-gradient-to-br from-gray-50 to-teal-50/30 rounded-xl border border-gray-100 hover:border-teal-200 hover:shadow-lg transition-all duration-300 text-center"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-teal-100 to-cyan-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-7 h-7 text-teal-600" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">{item.role}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center p-8 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl border border-teal-100">
          <p className="text-gray-700 text-lg leading-relaxed">
            HapticVerse represents a multidisciplinary collaboration combining software engineering,
            dental science, and educational technology to advance clinical training methods.
          </p>
        </div>
      </div>
    </section>
  );
}
