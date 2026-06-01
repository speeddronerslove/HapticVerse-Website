import { User, Eye, Edit, Calculator, GraduationCap } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: User,
      title: 'Teacher Prepares Case',
      description: 'Faculty creates customized scenarios by placing debris, calculus, and stains at specific locations and severity levels.',
      color: 'teal',
    },
    {
      icon: Eye,
      title: 'Student Examines',
      description: 'Students explore the 3D tooth model from all angles, identifying and evaluating oral hygiene conditions.',
      color: 'cyan',
    },
    {
      icon: Edit,
      title: 'Enter OHI Values',
      description: 'Students record their assessment findings by entering debris and calculus index values for each tooth surface.',
      color: 'blue',
    },
    {
      icon: Calculator,
      title: 'System Evaluates',
      description: 'Automated scoring compares student entries with the prepared case, providing instant feedback and accuracy metrics.',
      color: 'teal',
    },
    {
      icon: GraduationCap,
      title: 'Practice Mode',
      description: 'Students can practice freely without evaluation, building confidence and reinforcing learning through repetition.',
      color: 'cyan',
    },
  ];

  const colorClasses = {
    teal: {
      bg: 'bg-teal-100',
      text: 'text-teal-600',
      border: 'border-teal-200',
      gradient: 'from-teal-50 to-cyan-50',
    },
    cyan: {
      bg: 'bg-cyan-100',
      text: 'text-cyan-600',
      border: 'border-cyan-200',
      gradient: 'from-cyan-50 to-blue-50',
    },
    blue: {
      bg: 'bg-blue-100',
      text: 'text-blue-600',
      border: 'border-blue-200',
      gradient: 'from-blue-50 to-teal-50',
    },
  };

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A streamlined workflow designed for effective dental education
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-cyan-500 mx-auto mt-6"></div>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-teal-200 via-cyan-200 to-teal-200 -translate-y-1/2 -z-0"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, index) => {
              const colors = colorClasses[step.color as keyof typeof colorClasses];
              return (
                <div
                  key={index}
                  className="group relative"
                >
                  <div className={`p-8 bg-gradient-to-br ${colors.gradient} rounded-2xl border ${colors.border} hover:shadow-xl transition-all duration-300 h-full`}>
                    <div className="flex flex-col items-center text-center space-y-4">
                      <div className={`w-16 h-16 ${colors.bg} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <step.icon className={`w-8 h-8 ${colors.text}`} />
                      </div>
                      <div className="space-y-2">
                        <div className={`text-sm font-bold ${colors.text}`}>STEP {index + 1}</div>
                        <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                        <p className="text-gray-600 leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
