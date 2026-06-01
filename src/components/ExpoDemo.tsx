import { Monitor, MousePointer, Sparkles } from 'lucide-react';

export default function ExpoDemo() {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-100 rounded-full mb-6">
            <Sparkles className="w-5 h-5 text-teal-600" />
            <span className="text-teal-700 font-semibold">Live at the Expo</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Experience HapticVerse Live
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Visit our stall to try the interactive 3D simulation and see dental education technology in action
          </p>
        </div>

        <div className="relative">
          <div className="relative p-12 bg-gradient-to-br from-teal-50 via-white to-cyan-50 rounded-3xl border-2 border-teal-100 overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-200/30 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-200/30 rounded-full blur-3xl"></div>

            <div className="relative z-10 grid md:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-100 to-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Monitor className="w-8 h-8 text-teal-600" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">Live Demonstration</h3>
                <p className="text-gray-600">Watch real-time case evaluation</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <MousePointer className="w-8 h-8 text-cyan-600" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">Hands-On Trial</h3>
                <p className="text-gray-600">Interact with the 3D interface</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">Q&A Session</h3>
                <p className="text-gray-600">Meet the development team</p>
              </div>
            </div>

            <div className="relative z-10 bg-white rounded-2xl p-8 border-2 border-gray-100 shadow-lg">
              <div className="aspect-video bg-gradient-to-br from-gray-100 to-teal-50 rounded-xl flex items-center justify-center border border-gray-200">
                <div className="text-center space-y-4">
                  <div className="w-24 h-24 bg-gradient-to-br from-teal-100 to-cyan-100 rounded-3xl flex items-center justify-center mx-auto">
                    <div className="text-5xl">🦷</div>
                  </div>
                  <p className="text-gray-600 font-medium text-lg">Interactive Demo Placeholder</p>
                  <p className="text-gray-500 text-sm">Screenshots and videos will be displayed here</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-xl text-gray-700 font-medium mb-4">
            See how 3D simulation is transforming dental OHI education
          </p>
          <p className="text-gray-600">
            Our team will be available to answer questions and provide personalized demonstrations
          </p>
        </div>
      </div>
    </section>
  );
}
