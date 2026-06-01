import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-cyan-50 to-teal-50">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/2 w-[1000px] h-[1000px] bg-teal-100/30 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-1/2 -left-1/2 w-[1000px] h-[1000px] bg-cyan-100/30 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-teal-100/50 rounded-full border border-teal-200/50">
                <span className="text-teal-700 font-medium text-sm tracking-wide">3D Dental Education Technology</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight">
                Reimagining Dental OHI Training Through{' '}
                <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                  3D Simulation
                </span>
              </h1>
              <p className="text-xl lg:text-2xl text-gray-600 leading-relaxed">
                An immersive 3D platform that transforms how dental students learn Oral Hygiene Index assessment through interactive visualization and hands-on simulation.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group px-8 py-4 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-xl font-semibold text-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
                Explore the Simulation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="group px-8 py-4 bg-white text-teal-700 rounded-xl font-semibold text-lg border-2 border-teal-200 hover:border-teal-400 hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2">
                <Play className="w-5 h-5" />
                For Dental Institutions
              </button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-teal-200/50">
              <div>
                <div className="text-3xl font-bold text-teal-600">100%</div>
                <div className="text-sm text-gray-600">Accurate Scoring</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-teal-600">3D</div>
                <div className="text-sm text-gray-600">Visualization</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-teal-600">∞</div>
                <div className="text-sm text-gray-600">Practice Cases</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative w-full h-[500px] lg:h-[600px] flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-400/20 to-cyan-400/20 rounded-3xl backdrop-blur-sm"></div>
              <div className="relative w-full h-full rounded-3xl border-2 border-white/50 shadow-2xl bg-gradient-to-br from-white/80 to-teal-50/80 backdrop-blur-md overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-64 h-64 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-full opacity-20 blur-3xl animate-pulse"></div>
                </div>
                <div className="relative z-10 flex items-center justify-center h-full">
                  <div className="text-center space-y-4 p-8">
                    <div className="w-32 h-32 mx-auto bg-gradient-to-br from-teal-100 to-cyan-100 rounded-3xl flex items-center justify-center border-2 border-teal-200/50 shadow-lg">
                      <div className="text-6xl">🦷</div>
                    </div>
                    <p className="text-gray-600 font-medium">Interactive 3D Tooth Model</p>
                    <div className="flex gap-2 justify-center flex-wrap">
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-medium">Debris</span>
                      <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-medium">Calculus</span>
                      <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-medium">Stain</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
