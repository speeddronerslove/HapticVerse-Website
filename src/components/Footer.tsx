import { Mail, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-teal-900 text-white py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div className="space-y-4">
            <h3 className="text-3xl font-bold bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
              HapticVerse
            </h3>
            <p className="text-gray-300 leading-relaxed">
              3D Dental OHI Index Simulation Platform
            </p>
            <p className="text-gray-400 text-sm">
              Built for dental education and simulation
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-teal-400">Platform</h4>
            <ul className="space-y-2 text-gray-300">
              <li>3D Simulation Technology</li>
              <li>Interactive Learning</li>
              <li>Standardized Assessment</li>
              <li>Academic Integration</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-teal-400">Contact</h4>
            <div className="flex items-center gap-2 text-gray-300">
              <Mail className="w-5 h-5 text-teal-400" />
              <a href="mailto:contact@hapticverse.edu" className="hover:text-teal-400 transition-colors">
                contact@hapticverse.edu
              </a>
            </div>
            <p className="text-gray-400 text-sm">
              For institutional inquiries and demonstrations
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 HapticVerse. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm flex items-center gap-2">
              Made with <Heart className="w-4 h-4 text-teal-400" /> for dental education
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
