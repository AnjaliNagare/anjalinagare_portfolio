import About from "./about.jsx";
import Projects from "./projects.jsx";
import { Github } from "lucide-react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProjectDetails from "./ProjectDetails.jsx";

// New Home component to encapsulate the main page content
function Home() {
  return (
    <div className="bg-gradient-to-b from-[#462995] from-5% via-[#CF8F75] via-20% to-[#F0EFEC] to-90% min-h-screen dark:from-gray-800 dark:to-gray-900 text-black dark:text-white transition-colors duration-500">
      <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
        <nav className="flex items-center justify-between w-auto px-6 py-3 bg-[#0a0a23]/90 backdrop-blur-md rounded-full shadow-lg">
          <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
            🌸
          </div>

          <ul className="flex items-center space-x-6 ml-20">
            <li>
              <a href="#about" className="text-white hover:text-gray-300">
                About Me
              </a>
            </li>
            <li>
              <a href="#projects" className="text-white hover:text-gray-300">
                Projects
              </a>
            </li>
          </ul>

          <div className="ml-6">
            <a href="https://www.linkedin.com/in/anjali-nagare-53b818190" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white text-black px-2 py-1 rounded-md font-semibold text-sm">
              in
            </a>
          </div>
          <div className="ml-6">
            <a href="https://github.com/AnjaliNagare" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white hover:text-gray-300"
            >
              <Github size={20} />
            </a>
          </div>
        </nav>
      </header>

      <main className="pt-20 space-y-32">
        <section
          id="home"
          className="h-screen flex flex-col items-center justify-center"
        >
          <h1 className="text-5xl md:text-7xl font-bold font-serif text-white drop-shadow-lg mb-6">
            Hello Beautiful People{" "}
            <span className="inline-block animate-bounce">🌸</span>
          </h1>

          <p className="text-white/80 font-sans text-xl">
            I’m Anjali, I design with empathy, code with curiosity, and debug
            with caffeine.☕
          </p>

          <a
            href="#about"
            className="absolute bottom-6 flex items-center gap-4 px-6 py-3 bg-white/90 text-black rounded-full shadow-md hover:scale-105 transition left-1/2 -translate-x-1/2"
          >
            Scroll to know more
            <span className="w-6 h-6 flex items-center justify-center border border-dashed border-black rounded-full animate-bounce">
              ↓
            </span>
          </a>
        </section>

        <About />
        <Projects />

        <section id="contact" className="w-full rounded-2xl p-10 flex flex-col md:flex-row items-center justify-between" style={{ background: "radial-gradient(circle at 60% 50%, #e8a98a, #f5e6d8, #ffffff)" }}>
          <h2 className="text-3xl font-serif font-medium text-black leading-snug mb-6 md:mb-0">
            Have a project idea? <br /> Let's talk about it!
          </h2>
          <a
            href="mailto:anjalinagare20@gmail.com"
            className="bg-blue-600 text-white px-8 py-4 rounded-full font-medium text-sm hover:bg-blue-700 transition-colors whitespace-nowrap"
          >
            Connect With Me
          </a>
        </section>
        <section className="text-center font-serif font-medium mt-10 mb-6">
          {new Date().getFullYear()} designed by Anjali Nagare
        </section>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project/:id" element={<ProjectDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;