import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Quote from "./components/Quote";
import Features from "./components/Features";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-black text-white">
      <Navbar />
      <Hero />
      <About />
      <Quote />
      <Features />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
