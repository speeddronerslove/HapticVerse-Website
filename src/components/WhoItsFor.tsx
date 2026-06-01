import { Building2, GraduationCap, Users, TrendingUp } from 'lucide-react';

export default function WhoItsFor() {
  const audiences = [
    {
      icon: Building2,
      title: 'Dental Colleges & Universities',
      description: 'Enhance curriculum with modern simulation technology that complements traditional clinical training.',
      stats: 'Curriculum Enhancement',
    },
    {
      icon: GraduationCap,
      title: 'Dental Students',
      description: 'Build confidence and competence in OHI assessment through unlimited practice and instant feedback.',
      stats: 'Self-Paced Learning',
    },
    {
      icon: Users,
      title: 'Faculty & Clinical Instructors',
      description: 'Create customized teaching cases and track student progress with objective assessment metrics.',
      stats: 'Teaching Tools',
    },
    {
      icon: TrendingUp,
      title: 'Skill Development Programs',
      description: 'Standardized training modules for continuing education and professional development initiatives.',
      stats: 'Professional Growth',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Who It's For
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Designed for the entire dental education ecosystem
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-cyan-500 mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {audiences.map((audience, index) => (
            <div
              key={index}
              className="group relative overflow-hidden p-8 bg-white rounded-2xl border-2 border-gray-100 hover:border-teal-200 hover:shadow-2xl transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -translate-y-1/2 translate-x-1/2"></div>

              <div className="relative flex gap-6">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-teal-100 to-cyan-100 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <audience.icon className="w-8 h-8 text-teal-600" />
                </div>
                <div className="flex-1 space-y-3">
                  <h3 className="text-2xl font-bold text-gray-900">{audience.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-lg">{audience.description}</p>
                  <div className="inline-block px-4 py-2 bg-teal-50 rounded-lg border border-teal-100">
                    <span className="text-teal-700 font-semibold text-sm">{audience.stats}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
