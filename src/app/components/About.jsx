"use client";
import { useSelector } from "react-redux";
import Image from "next/image";

const About = () => {
  const theme = useSelector((state) => state.theme.mode);

  return (
    <section
      id="about"
      className={`py-20 transition-colors duration-300 ${
        theme === "dark" ? "bg-gray-800 text-white" : "bg-white text-gray-900"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Our Story</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Image
                src="https://images.unsplash.com/photo-1713740382577-3fecfc38a3b0?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="About Brew & Bean"
                width={500}
                height={500}
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
            <div className="space-y-6">
              <p className="text-lg">
                Founded in 2015, Brew & Bean started as a small passion project
                between two coffee enthusiasts. What began as a dream to share
                our love for exceptional coffee has grown into a beloved
                community hub.
              </p>
              <p className="text-lg">
                We source our beans directly from sustainable farms around the
                world, ensuring every cup you enjoy not only tastes incredible
                but also supports ethical farming practices.
              </p>
              <p className="text-lg">
                Our baristas are trained in the art of coffee making, bringing
                you both classic favorites and innovative creations that will
                delight your senses.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
