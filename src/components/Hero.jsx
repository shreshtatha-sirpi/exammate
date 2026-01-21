import { Button } from "./ui/button";
import Lottie from "lottie-react";
import animationData from "../assets/graduation-hat.json";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-black text-white pt-24"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* LEFT CONTENT */}
        <div className="space-y-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
            Prepare <span className="text-purple-500">Smart</span>, <br />
            Not Hard
          </h1>

          <p className="text-gray-300 max-w-md text-lg">
            ExamMate helps students prepare better with smart tips,
            resources, and motivation — all in one place.
          </p>

          <Button className="bg-purple-600 hover:bg-purple-500 px-8 py-6 text-lg">
            Start Learning
          </Button>
        </div>

        {/* RIGHT ANIMATION */}
        <div className="w-full max-w-md mx-auto">
          <Lottie
            animationData={animationData}
            loop
            autoplay
            style={{ height: 350 }}
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;
