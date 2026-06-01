import Hero from './components/Hero';
import About from './components/About';
import HowItWorks from './components/HowItWorks';
import KeyCapabilities from './components/KeyCapabilities';
import WhoItsFor from './components/WhoItsFor';
import Technology from './components/Technology';
import ExpoDemo from './components/ExpoDemo';
import Team from './components/Team';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <About />
      <HowItWorks />
      <KeyCapabilities />
      <WhoItsFor />
      <Technology />
      <ExpoDemo />
      <Team />
      <Footer />
    </div>
  );
}

export default App;
