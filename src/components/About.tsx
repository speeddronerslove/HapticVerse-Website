import { AlertCircle, Target } from 'lucide-react';

export default function About() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            About HapticVerse
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-cyan-500 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">The Challenge</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Traditional Oral Hygiene Index training relies on limited clinical cases, 2D images, and theoretical instruction. Students often struggle to visualize debris and calculus distribution, leading to inconsistent assessments and limited practice opportunities.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-teal-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">The Solution</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  HapticVerse provides an immersive 3D simulation environment where students can examine teeth from every angle, identify debris and calculus at various severity levels, and practice OHI-S scoring repeatedly with instant feedback. Each case is customizable by instructors for targeted learning.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="p-8 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl border border-teal-100">
            <div className="text-4xl font-bold text-teal-600 mb-2">Accurate</div>
            <p className="text-gray-700">Standardized assessment criteria ensure learning accuracy and consistency across all cases.</p>
          </div>
          <div className="p-8 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl border border-cyan-100">
            <div className="text-4xl font-bold text-cyan-600 mb-2">Repeatable</div>
            <p className="text-gray-700">Unlimited practice sessions allow students to master OHI evaluation at their own pace.</p>
          </div>
          <div className="p-8 bg-gradient-to-br from-blue-50 to-teal-50 rounded-2xl border border-blue-100">
            <div className="text-4xl font-bold text-blue-600 mb-2">Visual</div>
            <p className="text-gray-700">Interactive 3D models enhance spatial understanding and clinical observation skills.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
