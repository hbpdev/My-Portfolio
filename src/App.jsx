import { useEffect, useState, useRef} from "react";
import { Moon, Sun, Menu, X } from "lucide-react";

function App() {
  const [theme, setTheme] = useState("light");
  const [time, setTime] = useState(new Date());
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const mobileNavRef = useRef(null);
  
  const getTimeOfDayDotColor = () => {
    const hours = time.getHours();
    
    return hours >= 5 && hours < 18 ? "bg-yellow-400" : "bg-gray-400"; 
  };

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");

    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(interval);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onMouseDown);
    };
  }, [theme]);

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };
  const onKeyDown = (e) => {
    if (e.key === "Escape") setMobileNavOpen(false);
  };

  const onMouseDown = (e) => {
    if (!mobileNavRef.current) return;
    if (mobileNavOpen && !mobileNavRef.current.contains(e.target)) {
      setMobileNavOpen(false);
    }
  };

  window.addEventListener("keydown", onKeyDown);
  document.addEventListener("mousedown", onMouseDown);

  return (
    <div className="min-h-screen bg-[#efeee8] dark:bg-[#121212] text-black dark:text-white font-jetbrains transition-colors">
      <header className="sticky top-0 z-50 w-full px-4 md:px-6 py-4 flex justify-between items-center backdrop-blur bg-[#efeee8]/80 dark:bg-[#121212]/80">
        <div className="flex flex-col relative">
        <h1 className="text-3xl font-bold flex items-center gap-2 relative group cursor-pointer" onClick={() => window.location.reload()}>
          <span className="absolute left-[-1.5rem] text-[#16a085] opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-4xl leading-[40px] group-hover:drop-shadow-[0_0_6px_#16a085]">
            [
          </span>
          <div className="relative h-[40px] overflow-hidden font-jetbrains">
            <div className="transition-transform duration-500 ease-in-out group-hover:-translate-y-[43px]">
              <div className="h-[40px] leading-[40px] text-left">harrison</div>
              <div className="h-[40px] leading-[40px] text-left">phipps</div> 
            </div>
          </div>
          <span className="absolute right-[-1.5rem] text-[#16a085] opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-4xl leading-[40px] group-hover:drop-shadow-[0_0_6px_#16a085]">
            ]
          </span>
        </h1>


        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <div className="relative w-6 h-6 flex items-center justify-center">
            <div
              className="absolute w-6 h-6 rounded-full animate-pulse-dot opacity-50"
                style={{
                  backgroundColor: time.getHours() >= 5 && time.getHours() < 18 ? "#facc15" : "#9ca3af",
              }}
            ></div>
            <div
              className="w-3 h-3 rounded-full z-10"
              style={{
                backgroundColor: time.getHours() >= 5 && time.getHours() < 18 ? "#facc15" : "#9ca3af",
              }}
            ></div>
          </div>
            <span>{formatTime(time)}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 md:gap-4">
          <nav className="hidden md:flex gap-4 text-md font-large">
            {["About", "Skills", "Projects", "Contact Me"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s/g, "")}`}
                className="relative px-1 pb-1 text-gray-800 dark:text-gray-200 group"
              >
                {item}
                <span className="absolute bottom-0 left-0 h-0.5 w-full origin-center scale-x-0 rounded-full bg-gray-500 transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </a>
            ))}
          </nav>
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 text-black dark:text-white"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            className="md:hidden p-2 rounded-full bg-gray-200 dark:bg-gray-800 text-black dark:text-white"
            onClick={() => setMobileNavOpen((v) => !v)}
            aria-label="Open menu"
            aria-expanded={mobileNavOpen}
          >
            {mobileNavOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
          {mobileNavOpen && (
            <div
              ref={mobileNavRef}
              className="absolute right-4 top-[72px] md:hidden w-[min(90vw,340px)] rounded-2xl bg-white/90 dark:bg-black/80 backdrop-blur ring-1 ring-gray-200 dark:ring-gray-700 shadow-xl p-3"
            >
              <div className="flex flex-col">
                {["About", "Skills", "Projects", "Contact Me"].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase().replace(/\s/g, "")}`}
                    className="px-3 py-3 rounded-xl text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-900 transition"
                    onClick={() => setMobileNavOpen(false)}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="min-h-screen overflow-y-auto">
        
        <section className="flex flex-col items-center justify-center min-h-[85dvh] md:min-h-screen px-6 animate-fadeIn transform md:-translate-y-16">
          <div className="relative flex flex-col items-center justify-center"> 
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-jetbrains text-gray-800 dark:text-gray-300 border-r-4 border-orange-400 whitespace-nowrap overflow-hidden animate-typing">
              Harrison 
            </h2>
            <p className="text-xl mt-4 text-gray-700 dark:text-gray-300">Full-Stack Developer and Digital Forensic Analyst</p>
          </div>
          <div className="down-arrow"></div>
        </section>

        {/* About */}
        <section id="about" className="relative min-h-[85dvh] md:min-h-screen flex flex-col items-center px-6 py-20 md:py-0 md:justify-center animate-fadeIn">
          <h2 className="text-4xl font-bold mb-4 text-left w-full">About Me</h2>
          <p className="text-gray-700 dark:text-gray-300 text-lg text-left w-full">a bit about myself</p>

          {/* Divider */}
          <div className="my-4 w-full border-t border-gray-300 dark:border-gray-600"></div>

          <p className="text-gray-700 dark:text-gray-300 text-lg opacity-0 animate-fadeIn">
            Hi, I'm Harrison! 👋<br />
            I'm a third-year university student studying BSc Computer Forensics. I grew up around computers and tech. What started as a passion for gaming soon became a passion for behind the scenes. From here, I became interested in programming and learning about the cool things you can do with code. You can find my skills, past projects, future plans, and projects, as well as contact methods on this portfolio!
          </p>

          {/* Divider */}
          <div className="my-4 w-full border-t border-gray-300 dark:border-gray-600"></div>

          <p className="text-gray-700 dark:text-gray-300 text-left w-full text-lg opacity-0 animate-fadeIn">
            Current Achievements and Qualifications:
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-2 pt-7">
            {/* Degree Spotlight */}
            <div className="flex flex-col h-full p-6 rounded-2xl shadow-md ring-1 ring-gray-200 dark:ring-gray-700 bg-white/40 dark:bg-black/50 backdrop-blur-md space-y-6">
              {/* Heading and Status Badge */}
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold">Degree</h3>
                <span className="text-xs px-2 py-1 rounded-full font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-600 dark:text-white">
                  In Progress
                </span>
              </div>

              {/* Degree Title */}
              <p className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                BSc (Hons) Computer Forensics
              </p>

              {/* Summary */}
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                Studying digital forensics and cybersecurity, emphasising secure systems design, vulnerability assessment, and problem-solving in complex computing environments.
              </p>

              {/* Dissertation Block */}
              <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg space-y-3">
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  🧪 Dissertation Project
                </h4>
                <p className="text-sm text-gray-800 dark:text-gray-300">
                  Developing a forensic-grade browser extension for capturing and analyzing live web activity with minimal footprint. The tool focuses on real-time metadata capture, encrypted logging, and exportable evidence bundles.
                </p>
                <a
                  href="https://github.com/hbpdev/My-Portfolio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3 py-1.5 text-sm font-medium bg-black text-white rounded-md hover:bg-gray-800"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 .5C5.73.5.5 5.73.5 12c0..." />
                  </svg>
                  GitHub Repository
                </a>
              </div>

              {/* Curriculum Link */}
              <a
                href="https://curriculum.southwales.ac.uk/Course/Details?courseId=CRS000217"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
              >
                View course curriculum ↗
              </a>

              </div>

            
            {/* SECONDARY EDUCATION */}
            <div className="flex flex-col h-full p-6 rounded-2xl shadow-md ring-1 ring-gray-200 dark:ring-gray-700 bg-white/40 backdrop-blur-md dark:bg-black/70">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">Secondary Education</h3>
                <span className="text-xs px-2 py-1 rounded-full font-medium bg-green-100 text-green-800 dark:bg-green-700 dark:text-white">Completed</span>
              </div>

              <div className="text-sm text-gray-800 dark:text-gray-300 space-y-4">
                <div>
                  <h4 className="font-semibold text-lg text-gray-600 dark:text-gray-400 mb-1">GCSEs – 📍 Cokethorpe School</h4>
                  <ul className="list-disc list-inside space-y-1">
                    {[
                      "Maths – 7", "English Literature – 6", "English Language – 7",
                      "Biology – 9", "Chemistry – 7", "Physics – 6",
                      "Drama – 5", "Music – 6", "D & T – 5", "PE – 6"
                    ].map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-gray-600 dark:text-gray-400 mb-1">A-Levels – 📍 Wood Green School</h4>
                  <ul className="list-disc list-inside space-y-1">
                    {["Biology – D", "Chemistry – D", "PE – D", "EPQ – C"].map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                </div>
              </div>
            </div>      
            {/* Other Qualifications */}
            <div className="flex flex-col h-full p-6 rounded-2xl shadow-md ring-1 ring-gray-200 dark:ring-gray-700 bg-white/40 backdrop-blur-md dark:bg-black/70">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">Other Qualifications</h3>
                <span className="text-xs px-2 py-1 rounded-full font-medium bg-green-100 text-green-800 dark:bg-green-700 dark:text-white">Completed</span>
              </div>

              <ul className="text-sm text-gray-800 dark:text-gray-300 space-y-2 mb-4">
                <li className="flex flex-col">
                  <span>Cybersecurity Certification</span>
                  <a
                    href="https://theaimgroup.co.uk/courses/level-2/principles-of-cyber-security"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-blue-600 hover:underline"
                  >
                    View certificate ↗
                  </a>
                </li>
              </ul>

              <hr className="border-gray-300 dark:border-gray-600 my-2" />

              <ul className="text-sm text-gray-800 dark:text-gray-300 space-y-1">
                <li>Duke of Edinburgh – Bronze</li>
                <li>LAMDA – Level 6</li>
                <li>Shotokan Karate – 2nd Dan Black Belt</li>
                <li>Drums – Grade 5</li>
                <li>Flute – Grade 5</li>
              </ul>

              <div className="mt-4 text-sm text-gray-500 dark:text-gray-400 text-right">📍 Miscellaneous</div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="relative min-h-[85dvh] md:min-h-screen flex flex-col items-center px-6 py-20 md:py-0 md:justify-center animate-fadeIn">
          <h2 className="text-4xl font-bold mb-4 text-right w-full">Skills</h2>
          <div className="mt-10 grid grid-cols-6 justify-items-center gap-8 max-lg:grid-cols-4 max-md:grid-cols-3 max-md:gap-6 max-sm:grid-cols-2 xl:px-10">
            {/* JavaScript */}
            <div className="relative aspect-square w-full min-w-[9.5rem] max-w-[12rem] rounded-3xl border-2 border-opacity-5 border-gray-300 bg-white/5 transition-opacity duration-1000 opacity-100">
              <div className="z-20 absolute inset-0 flex items-center justify-center rounded-3xl bg-white/20 opacity-0 dark:bg-black/70 backdrop-blur-md transition-opacity duration-300 hover:opacity-100">
                <h5 className="m-2 text-center text-black dark:text-gray-300 text-sm max-md:text-base">
                  <strong className="text-lg max-md:text-base block">JavaScript</strong>
                  Powerful scripting language primarily used for dynamic web content.
                </h5>
              </div>
              <div className="z-10 flex h-full w-full flex-col items-center justify-center">
                <img
                  alt="JavaScript Skill"
                  loading="lazy"
                  width="100"
                  height="100"
                  decoding="async"
                  className="w-1/2"
                  style={{ color: "transparent" }}
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
                />
                <h3 className="mt-4 text-center text-2xl font-bold max-xl:text-xl max-md:text-lg">
                  JavaScript
                </h3>
              </div>
            </div>
            {/* TypeScript */}
            <div className="relative aspect-square w-full min-w-[9.5rem] max-w-[12rem] rounded-3xl border-2 border-opacity-5 border-gray-300 bg-white/5 transition-opacity duration-1000 opacity-100">
              <div className="z-20 absolute inset-0 flex items-center justify-center rounded-3xl bg-white/20 opacity-0 dark:bg-black/70 backdrop-blur-md transition-opacity duration-300 hover:opacity-100">
                <h5 className="m-2 text-center text-black dark:text-gray-300 text-sm max-md:text-base">
                  <strong className="text-lg max-md:text-base block">TypeScript</strong>
                  A superset of JavaScript that adds static typing and other features.
                </h5>
              </div>
              <div className="z-10 flex h-full w-full flex-col items-center justify-center">
                <img
                  alt="TypeScript Skill"
                  loading="lazy"
                  width="100"
                  height="100"
                  decoding="async"
                  className="w-1/2"
                  style={{ color: "transparent" }}
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg"
                />
                <h3 className="mt-4 text-center text-2xl font-bold max-xl:text-xl max-md:text-lg">
                  TypeScript
                </h3>
              </div>
            </div>
            {/* NodeJS */}
            <div className="relative aspect-square w-full min-w-[9.5rem] max-w-[12rem] rounded-3xl border-2 border-opacity-5 border-gray-300 bg-white/5 transition-opacity duration-1000 opacity-100">
              <div className="z-20 absolute inset-0 flex items-center justify-center rounded-3xl bg-white/20 opacity-0 dark:bg-black/70 backdrop-blur-md transition-opacity duration-300 hover:opacity-100">
                <h5 className="m-2 text-center text-black dark:text-gray-300 text-sm max-md:text-base">
                  <strong className="text-lg max-md:text-base block">NodeJS</strong>
                  Server-side JavaScript runtime that allows building scalable network applications.
                </h5>
              </div>
              <div className="z-10 flex h-full w-full flex-col items-center justify-center">
                <img
                  alt="NodeJS Skill"
                  loading="lazy"
                  width="100"
                  height="100"
                  decoding="async"
                  className="w-1/2"
                  style={{ color: "transparent" }}
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
                />
                <h3 className="mt-4 text-center text-2xl font-bold max-xl:text-xl max-md:text-lg">
                  NodeJS
                </h3>
              </div>
            </div>
            {/* Java */}
            <div className="relative aspect-square w-full min-w-[9.5rem] max-w-[12rem] rounded-3xl border-2 border-opacity-5 border-gray-300 bg-white/5 transition-opacity duration-1000 opacity-100">
              <div className="z-20 absolute inset-0 flex items-center justify-center rounded-3xl bg-white/20 opacity-0 dark:bg-black/70 backdrop-blur-md transition-opacity duration-300 hover:opacity-100">
                <h5 className="m-2 text-center text-black dark:text-gray-300 text-sm max-md:text-base">
                  <strong className="text-lg max-md:text-base block">Java</strong>
                  Versatile and widely-used object-oriented programming language.
                </h5>
              </div>
              <div className="z-10 flex h-full w-full flex-col items-center justify-center">
                <img
                  alt="Java Skill"
                  loading="lazy"
                  width="100"
                  height="100"
                  decoding="async"
                  className="w-1/2"
                  style={{ color: "transparent" }}
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg"
                />
                <h3 className="mt-4 text-center text-2xl font-bold max-xl:text-xl max-md:text-lg">
                  Java
                </h3>
              </div>
            </div>
            {/* React */}
            <div className="relative aspect-square w-full min-w-[9.5rem] max-w-[12rem] rounded-3xl border-2 border-opacity-5 border-gray-300 bg-white/5 transition-opacity duration-1000 opacity-100">
              <div className="z-20 absolute inset-0 flex items-center justify-center rounded-3xl bg-white/20 opacity-0 dark:bg-black/70 backdrop-blur-md transition-opacity duration-300 hover:opacity-100">
                <h5 className="m-2 text-center text-black dark:text-gray-300 text-sm max-md:text-base">
                  <strong className="text-lg max-md:text-base block">React</strong>
                  JavaScript library for building reactive user interfaces based on reusable components.
                </h5>
              </div>
              <div className="z-10 flex h-full w-full flex-col items-center justify-center">
                <img
                  alt="React Skill"
                  loading="lazy"
                  width="100"
                  height="100"
                  decoding="async"
                  className="w-1/2"
                  style={{ color: "transparent" }}
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
                />
                <h3 className="mt-4 text-center text-2xl font-bold max-xl:text-xl max-md:text-lg">
                  React
                </h3>
              </div>
            </div>
            {/* C# */}
            <div className="relative aspect-square w-full min-w-[9.5rem] max-w-[12rem] rounded-3xl border-2 border-opacity-5 border-gray-300 bg-white/5 transition-opacity duration-1000 opacity-100">
              <div className="z-20 absolute inset-0 flex items-center justify-center rounded-3xl bg-white/20 opacity-0 dark:bg-black/70 backdrop-blur-md transition-opacity duration-300 hover:opacity-100">
                <h5 className="m-2 text-center text-black dark:text-gray-300 text-sm max-md:text-base">
                  <strong className="text-lg max-md:text-base block">C#</strong>
                  Multi-paradigm programming language developed by Microsoft for building Windows applications.
                </h5>
              </div>
              <div className="z-10 flex h-full w-full flex-col items-center justify-center">
                <img
                  alt="C# Skill"
                  loading="lazy"
                  width="100"
                  height="100"
                  decoding="async"
                  className="w-1/2"
                  style={{ color: "transparent" }}
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg"
                />
                <h3 className="mt-4 text-center text-2xl font-bold max-xl:text-xl max-md:text-lg">
                  C#
                </h3>
              </div>
            </div>
            {/* TailwindCSS */}
            <div className="relative aspect-square w-full min-w-[9.5rem] max-w-[12rem] rounded-3xl border-2 border-opacity-5 border-gray-300 bg-white/5 transition-opacity duration-1000 opacity-100">
              <div className="z-20 absolute inset-0 flex items-center justify-center rounded-3xl bg-white/20 opacity-0 dark:bg-black/70 backdrop-blur-md transition-opacity duration-300 hover:opacity-100">
                <h5 className="m-2 text-center text-black dark:text-gray-300 text-sm max-md:text-base">
                  <strong className="text-lg max-md:text-base block">TailwindCSS</strong>
                  Utility-first CSS framework designed for rapid development.
                </h5>
              </div>
              <div className="z-10 flex h-full w-full flex-col items-center justify-center">
                <img
                  alt="TailwindCSS Skill"
                  loading="lazy"
                  width="100"
                  height="100"
                  decoding="async"
                  className="w-1/2"
                  style={{ color: "transparent" }}
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg"
                />
                <h3 className="mt-4 text-center text-2xl font-bold max-xl:text-xl max-md:text-lg">
                  TailwindCSS
                </h3>
              </div>
            </div>
            {/* Python */}
            <div className="relative aspect-square w-full min-w-[9.5rem] max-w-[12rem] rounded-3xl border-2 border-opacity-5 border-gray-300 bg-white/5 transition-opacity duration-1000 opacity-100">
              <div className="z-20 absolute inset-0 flex items-center justify-center rounded-3xl bg-white/20 opacity-0 dark:bg-black/70 backdrop-blur-md transition-opacity duration-300 hover:opacity-100">
                <h5 className="m-2 text-center text-black dark:text-gray-300 text-sm max-md:text-base">
                  <strong className="text-lg max-md:text-base block">Python</strong>
                  Powerful, high-level, general-purpose programming language known for its simplicity.
                </h5>
              </div>
              <div className="z-10 flex h-full w-full flex-col items-center justify-center">
                <img
                  alt="Python Skill"
                  loading="lazy"
                  width="100"
                  height="100"
                  decoding="async"
                  className="w-1/2"
                  style={{ color: "transparent" }}
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
                />
                <h3 className="mt-4 text-center text-2xl font-bold max-xl:text-xl max-md:text-lg">
                  Python
                </h3>
              </div>
            </div>
            {/* MongoDB */}  
            <div className="relative aspect-square w-full min-w-[9.5rem] max-w-[12rem] rounded-3xl border-2 border-opacity-5 border-gray-300 bg-white/5 transition-opacity duration-1000 opacity-100">
              <div className="z-20 absolute inset-0 flex items-center justify-center rounded-3xl bg-white/20 opacity-0 dark:bg-black/70 backdrop-blur-md transition-opacity duration-300 hover:opacity-100">
                <h5 className="m-2 text-center text-black dark:text-gray-300 text-sm max-md:text-base">
                  <strong className="text-lg max-md:text-base block">MongoDB</strong>
                  A NoSQL database that uses a document-oriented model to store data.
                </h5>
              </div>
              <div className="z-10 flex h-full w-full flex-col items-center justify-center">
                <img
                  alt="MongoDB Skill"
                  loading="lazy"
                  width="100"
                  height="100"
                  decoding="async"
                  className="w-1/2"
                  style={{ color: "transparent" }}
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"
                />
                <h3 className="mt-4 text-center text-2xl font-bold max-xl:text-xl max-md:text-lg">
                  MongoDB
                </h3>
              </div>
            </div>
            {/* PostgreSQL */}
            <div className="relative aspect-square w-full min-w-[9.5rem] max-w-[12rem] rounded-3xl border-2 border-opacity-5 border-gray-300 bg-white/5 transition-opacity duration-1000 opacity-100">
              <div className="z-20 absolute inset-0 flex items-center justify-center rounded-3xl bg-white/20 opacity-0 dark:bg-black/70 backdrop-blur-md transition-opacity duration-300 hover:opacity-100">
                <h5 className="m-2 text-center text-black dark:text-gray-300 text-sm max-md:text-base">
                  <strong className="text-lg max-md:text-base block">PostgreSQL</strong>
                  Reliable, open-source RDBMS with SQL compliance, extensibility, and advanced features for data management.
                </h5>
              </div>
              <div className="z-10 flex h-full w-full flex-col items-center justify-center">
                <img
                  alt="PostgreSQL Skill"
                  loading="lazy"
                  width="100"
                  height="100"
                  decoding="async"
                  className="w-1/2"
                  style={{ color: "transparent" }}
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg"
                />
                <h3 className="mt-4 text-center text-2xl font-bold max-xl:text-xl max-md:text-lg">
                  PostgreSQL
                </h3>
              </div>
            </div>
            {/* Git */}
            <div className="relative aspect-square w-full min-w-[9.5rem] max-w-[12rem] rounded-3xl border-2 border-opacity-5 border-gray-300 bg-white/5 transition-opacity duration-1000 opacity-100">
              <div className="z-20 absolute inset-0 flex items-center justify-center rounded-3xl bg-white/20 opacity-0 dark:bg-black/70 backdrop-blur-md transition-opacity duration-300 hover:opacity-100">
                <h5 className="m-2 text-center text-black dark:text-gray-300 text-sm max-md:text-base">
                  <strong className="text-lg max-md:text-base block">Git</strong>
                  Distributed version control system used for tracking changes in source code during software development.
                </h5>
              </div>
              <div className="z-10 flex h-full w-full flex-col items-center justify-center">
                <img
                  alt="Git Skill"
                  loading="lazy"
                  width="100"
                  height="100"
                  decoding="async"
                  className="w-1/2"
                  style={{ color: "transparent" }}
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg"
                />
                <h3 className="mt-4 text-center text-2xl font-bold max-xl:text-xl max-md:text-lg">
                  Git
                </h3>
              </div>
            </div>
            {/*Docker*/}
            <div className="relative aspect-square w-full min-w-[9.5rem] max-w-[12rem] rounded-3xl border-2 border-opacity-5 border-gray-300 bg-white/5 transition-opacity duration-1000 opacity-100">
              <div className="z-5 absolute inset-0 flex items-center justify-center rounded-3xl bg-white/20 opacity-0 dark:bg-black/70 backdrop-blur-md transition-opacity duration-300 hover:opacity-100">
                <h5 className="m-2 text-center text-black dark:text-gray-300 text-sm max-md:text-base">
                  <strong className="text-lg max-md:text-base block">Docker</strong>
                  Platform for developing, shipping, and running applications in containers.
                </h5>
              </div>
              <div className="z-10 flex h-full w-full flex-col items-center justify-center">
                <img
                  alt="Docker Skill"
                  loading="lazy"
                  width="100"
                  height="100"
                  decoding="async"
                  className="w-1/2"
                  style={{ color: "transparent" }}
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg"
                />
                <h3 className="mt-4 text-center text-2xl font-bold max-xl:text-xl max-md:text-lg">
                  Docker
                </h3>
              </div>
            </div>
            {/* Discord.js */}
            <div className="relative aspect-square w-full min-w-[9.5rem] max-w-[12rem] rounded-3xl border-2 border-opacity-5 border-gray-300 bg-white/5 transition-opacity duration-1000 opacity-100">
              <div className="z-20 absolute inset-0 flex items-center justify-center rounded-3xl bg-white/20 opacity-0 dark:bg-black/70 backdrop-blur-md transition-opacity duration-300 hover:opacity-100">
                <h5 className="m-2 text-center text-black dark:text-gray-300 text-sm max-md:text-base">
                  <strong className="text-lg max-md:text-base block">Discord.js</strong>
                  A powerful library for building bots and integrations with the Discord API.
                </h5>
              </div>
              <div className="z-10 flex h-full w-full flex-col items-center justify-center">
                <img
                  alt="Discord.js Skill"
                  loading="lazy"
                  width="100"
                  height="100"
                  decoding="async"
                  className="w-1/2"
                  style={{ color: "transparent" }}
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/discordjs/discordjs-original.svg"
                />
                <h3 className="mt-4 text-center text-2xl font-bold max-xl:text-xl max-md:text-lg">
                  Discord.js
                </h3>
              </div>
            </div>
            {/* SQL */}
            <div className="relative aspect-square w-full min-w-[9.5rem] max-w-[12rem] rounded-3xl border-2 border-opacity-5 border-gray-300 bg-white/5 transition-opacity duration-1000 opacity-100">
              <div className="z-20 absolute inset-0 flex items-center justify-center rounded-3xl bg-white/20 opacity-0 dark:bg-black/70 backdrop-blur-md transition-opacity duration-300 hover:opacity-100">
                <h5 className="m-2 text-center text-black dark:text-gray-300 text-sm max-md:text-base">
                  <strong className="text-lg max-md:text-base block">SQL</strong>
                  Language for managing and querying relational databases using structured commands.
                </h5>
              </div>
              <div className="z-10 flex h-full w-full flex-col items-center justify-center">
                <img
                  alt="SQL Skill"
                  loading="lazy"
                  width="100"
                  height="100"
                  decoding="async"
                  className="w-1/2"
                  style={{ color: "transparent" }}
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg"
                />
                <h3 className="mt-4 text-center text-2xl font-bold max-xl:text-xl max-md:text-lg">
                  SQL
                </h3>
              </div>
            </div>
            {/* C++ */}
            <div className="relative aspect-square w-full min-w-[9.5rem] max-w-[12rem] rounded-3xl border-2 border-opacity-5 border-gray-300 bg-white/5 transition-opacity duration-1000 opacity-100">
              <div className="z-20 absolute inset-0 flex items-center justify-center rounded-3xl bg-white/20 opacity-0 dark:bg-black/70 backdrop-blur-md transition-opacity duration-300 hover:opacity-100">
                <h5 className="m-2 text-center text-black dark:text-gray-300 text-sm max-md:text-base">
                  <strong className="text-lg max-md:text-base block">C++</strong>
                  High-performance, general-purpose language used for systems, games, and critical software.
                </h5>
              </div>
              <div className="z-10 flex h-full w-full flex-col items-center justify-center">
                <img
                  alt="C++ Skill"
                  loading="lazy"
                  width="100"
                  height="100"
                  decoding="async"
                  className="w-1/2"
                  style={{ color: "transparent" }}
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg"
                />
                <h3 className="mt-4 text-center text-2xl font-bold max-xl:text-xl max-md:text-lg">
                  C++
                </h3>
              </div>
            </div>
            {/* Placeholder */}
            <div className="relative aspect-square w-full min-w-[9.5rem] max-w-[12rem] rounded-3xl border-2 border-dashed border-gray-400 bg-white/5 transition-opacity duration-300 opacity-70 hover:opacity-100">
              <div className="z-10 flex h-full w-full flex-col items-center justify-center">
                <span className="text-4xl text-gray-400 dark:text-gray-500">+</span>
                <p className="mt-2 text-center text-sm text-gray-400 dark:text-gray-500">Coming Soon</p>
              </div>
            </div>
            {/* Placeholder */}
            <div className="relative aspect-square w-full min-w-[9.5rem] max-w-[12rem] rounded-3xl border-2 border-dashed border-gray-400 bg-white/5 transition-opacity duration-300 opacity-70 hover:opacity-100">
              <div className="z-10 flex h-full w-full flex-col items-center justify-center">
                <span className="text-4xl text-gray-400 dark:text-gray-500">+</span>
                <p className="mt-2 text-center text-sm text-gray-400 dark:text-gray-500">Coming Soon</p>
              </div>
            </div>
            {/* Placeholder */}
            <div className="relative aspect-square w-full min-w-[9.5rem] max-w-[12rem] rounded-3xl border-2 border-dashed border-gray-400 bg-white/5 transition-opacity duration-300 opacity-70 hover:opacity-100">
              <div className="z-10 flex h-full w-full flex-col items-center justify-center">
                <span className="text-4xl text-gray-400 dark:text-gray-500">+</span>
                <p className="mt-2 text-center text-sm text-gray-400 dark:text-gray-500">Coming Soon</p>
              </div>
            </div>
          </div>
          {/* Divider */}
          <div className="my-4 w-full border-t border-gray-300 dark:border-gray-600"></div>
          <p className="text-gray-700 dark:text-gray-300 text-left w-full text-lg opacity-0 animate-fadeIn">
          Other Skills: Magnet:Axiom + Examine, VMWare, VirtualBox, FTK Imager, Packet Tracer, Autopsy.</p>
          <p className="text-gray-700 dark:text-gray-300 text-left w-full text-lg opacity-0 animate-fadeIn">
          Also Have Experience using: Windows, MacOS, IOS, Android, Linux, Ubuntu, Windows Server. </p>
        </section>

        {/* Projects */}
        <section id="projects" className="relative min-h-[85dvh] md:min-h-screen flex flex-col items-center px-6 py-20 md:py-0 md:justify-center animate-fadeIn">
          <h2 className="text-4xl font-bold mb-4">Projects</h2>

          {/* Divider */}
          <div className="my-4 w-full border-t border-gray-300 dark:border-gray-600"></div>

          {/* Card Stack Layout */}
          <div className="w-full max-w-7xl mx-auto">
            {(() => {
              const featured = {
                title: "The Machine Investigator (Dissertation)",
                image: "/images/machineinvestigator.png", 
                github: "https://github.com/hbpdev/My-Portfolio",
                summary:
                  "Final Year Dissertation Project. AI model trained to demo forensic cases to assist with forensic investigations and analysis.",
                tech: ["React", "Vite", "Tailwind", "LLM"],
                demo: `${import.meta.env.BASE_URL}case-clarity/#/`,
                year: 2026,
                badge: "Featured",
              };

              const projects = [
                {
                  title: "BestiaryBot",
                  image: "/images/bestiarybot.png",
                  github: "https://github.com/hbpdev/BestiaryBot",
                  summary:
                    "A Role Assignment Bot that uses Hypixel API to look up Skyblock profiles. Offline caching, status locations, and bestiary guides and more.",
                  tech: ["Next.js", "Hypixel API", "Discord.js"],
                  demo: "",
                  year: 2024,
                },
                {
                  title: "Ripple",
                  image: "/images/ripple.png",
                  github: "https://github.com/hbpdev/ripple",
                  summary:
                    "**WIP** Positivity app focused on daily good deeds. You get assigned a random good deed once every day and can share it with others.",
                  tech: ["X-Code", "Java", "Tailwind"],
                  demo: "",
                  year: 2025,
                },
                {
                  title: "Future Project",
                  image: "",
                  github: "https://github.com/hbpdev/",
                  summary:
                    "Future Projects Pending...",
                  tech: ["Code", "API", "Development"],
                  demo: "",
                  year: 2026,
                },
              ];

              return (
                <div className="space-y-10">
                  {/* Featured */}
                  <article className="group relative overflow-hidden rounded-3xl bg-white/70 dark:bg-gray-900/60 backdrop-blur ring-1 ring-gray-200 dark:ring-gray-700 shadow-lg">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                      <div className="relative min-h-[260px] lg:min-h-[360px]">
                        <img
                          src={featured.image}
                          alt={featured.title}
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-black/20 to-transparent" />

                        <div className="absolute left-5 top-5 flex items-center gap-2">
                          <span className="text-xs px-3 py-1 rounded-full bg-white/15 text-white ring-1 ring-white/20 backdrop-blur">
                            {featured.badge}
                          </span>
                          <span className="text-xs px-3 py-1 rounded-full bg-black/30 text-white ring-1 ring-white/20 backdrop-blur">
                            {featured.year}
                          </span>
                        </div>

                        <span className="absolute left-5 bottom-5 text-white text-lg font-semibold drop-shadow">
                          {featured.title}
                        </span>
                      </div>

                      <div className="p-6 lg:p-8 flex flex-col justify-between">
                        <div>
                          <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                            {featured.title}
                          </h3>
                          <p className="mt-3 text-sm lg:text-base text-gray-700 dark:text-gray-300">
                            {featured.summary}
                          </p>

                          <ul className="mt-5 flex flex-wrap gap-2">
                            {featured.tech.map((t) => (
                              <li
                                key={t}
                                className="text-xs px-2 py-1 rounded-md bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
                              >
                                {t}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center gap-3">
                          {featured.demo && (
                            <a
                              className="px-4 py-2 text-sm rounded-xl bg-black text-white hover:bg-gray-800"
                              href={featured.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Live Demo
                            </a>
                          )}
                          {featured.github && (
                            <a
                              className="px-4 py-2 text-sm rounded-xl ring-1 ring-inset ring-gray-300 dark:ring-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800"
                              href={featured.github}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              View Code
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>

                  {/* More Projects */}
                  <div className="flex items-end justify-between">
                    <h3 className="text-xl font-bold">More Projects</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project) => (
                      <article
                        key={project.title}
                        className="group relative overflow-hidden rounded-2xl bg-white/70 dark:bg-gray-900/60 backdrop-blur ring-1 ring-gray-200 dark:ring-gray-700 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-xl"
                        style={{ perspective: 1000 }}
                      >
                        <div className="relative h-48">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-70" />
                          <span className="absolute left-3 bottom-3 text-white text-sm px-2 py-1 rounded-md bg-black/40 ring-1 ring-white/20">
                            {project.title}
                          </span>
                        </div>

                        <div className="p-5">
                          <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-3">
                            {project.summary}
                          </p>

                          <ul className="mt-3 flex flex-wrap gap-2">
                            {project.tech.map((t) => (
                              <li
                                key={t}
                                className="text-xs px-2 py-1 rounded-md bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
                              >
                                {t}
                              </li>
                            ))}
                          </ul>

                          <div className="mt-5 flex items-center gap-3">
                            {project.demo && (
                              <a
                                className="px-3 py-1.5 text-sm rounded-md bg-black text-white hover:bg-gray-800"
                                href={project.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                Live
                              </a>
                            )}

                            {project.github && (
                              <a
                                className="px-3 py-1.5 text-sm rounded-md ring-1 ring-inset ring-gray-300 dark:ring-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800"
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                Code
                              </a>
                            )}

                            <span className="ml-auto text-xs text-gray-500">{project.year}</span>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="min-h-[85dvh] md:min-h-screen flex flex-col items-center px-6 py-20 md:py-0 md:justify-center animate-fadeIn">
          <h2 className="text-4xl font-bold mb-4">Contact Me</h2>

          {/* Divider */}
          <div className="my-4 w-full border-t border-gray-300 dark:border-gray-600"></div>


          <div className="w-full max-w-md bg-white/70 dark:bg-black/50 backdrop-blur-md rounded-2xl p-6 shadow-lg ring-1 ring-gray-300 dark:ring-gray-700 transition-all hover:scale-[1.02] duration-300">

            <h2 className="text-2xl font-bold text-center mb-6 text-gray-900 dark:text-white">
              Let's Connect
            </h2>

            <ul className="space-y-5 text-sm text-gray-800 dark:text-gray-200">
              {/* Email */}
              <li className="flex items-center gap-4">
                <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4 4h16v16H4V4zm8 7L4 6v12h16V6l-8 5z" />
                </svg>
                <a href="mailto:harryphipps82@gmail.com" className="hover:underline">Gmail</a>
              </li>

              {/* LinkedIn */}
              <li className="flex items-center gap-4">
                <svg className="w-5 h-5 text-[#0A66C2]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM0 8h5v16H0V8zm7.5 0H12v2.4h.08c.61-1.16 2.11-2.4 4.42-2.4 4.73 0 5.5 3.1 5.5 7.13V24h-5V15.3c0-2.07-.04-4.74-2.89-4.74-2.9 0-3.34 2.26-3.34 4.59V24h-5V8z"/>
                </svg>
                <a href="https://www.linkedin.com/in/harrison-phipps-b787ab309/" target="_blank" rel="noopener noreferrer" className="hover:underline">
                LinkedIn
                </a> 
              </li>

              {/* Instagram */}
              <li className="flex items-center gap-4">
                <svg className="w-5 h-5 text-pink-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm10 2c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3h10zm-5 3a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6zm4.5-.25a1.25 1.25 0 100 2.5 1.25 1.25 0 000-2.5z" />
                </svg>
                <a href="https://instagram.com/harrisonbphipps" target="_blank" rel="noopener noreferrer" className="hover:underline">
                  Instagram
                </a>
              </li>
            </ul>

          </div>
        </section>


        <footer className="w-full py-6 text-center text-gray-700 dark:text-gray-300 flex flex-col items-center gap-3">
        <p className="text-sm font-semibold">Designed with ❤️ and built with 💻 and ☕ by Harrison.</p>
        <button
          className="btn-github"
          onClick={() => window.open('https://github.com/hbpdev/My-Portfolio', '_blank')}
          aria-label="View source code on GitHub"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M7.99992 1.33331C7.12444 1.33331 6.25753 1.50575 5.4487 1.84078C4.63986 2.17581 3.90493 2.66688 3.28587 3.28593C2.03563 4.53618 1.33325 6.23187 1.33325 7.99998C1.33325 10.9466 3.24659 13.4466 5.89325 14.3333C6.22659 14.3866 6.33325 14.18 6.33325 14C6.33325 13.8466 6.33325 13.4266 6.33325 12.8733C4.48659 13.2733 4.09325 11.98 4.09325 11.98C3.78659 11.2066 3.35325 11 3.35325 11C2.74659 10.5866 3.39992 10.6 3.39992 10.6C4.06659 10.6466 4.41992 11.2866 4.41992 11.2866C4.99992 12.3 5.97992 12 6.35992 11.84C6.41992 11.4066 6.59325 11.1133 6.77992 10.9466C5.29992 10.78 3.74659 10.2066 3.74659 7.66665C3.74659 6.92665 3.99992 6.33331 4.43325 5.85998C4.36659 5.69331 4.13325 4.99998 4.49992 4.09998C4.49992 4.09998 5.05992 3.91998 6.33325 4.77998C6.85992 4.63331 7.43325 4.55998 7.99992 4.55998C8.56659 4.55998 9.13992 4.63331 9.66659 4.77998C10.9399 3.91998 11.4999 4.09998 11.4999 4.09998C11.8666 4.99998 11.6333 5.69331 11.5666 5.85998C11.9999 6.33331 12.2533 6.92665 12.2533 7.66665C12.2533 10.2133 10.6933 10.7733 9.20659 10.94C9.44659 11.1466 9.66659 11.5533 9.66659 12.1733C9.66659 13.0666 9.66659 13.7866 9.66659 14C9.66659 14.18 9.77325 14.3933 10.1133 14.3333C12.7599 13.44 14.6666 10.9466 14.6666 7.99998C14.6666 7.1245 14.4941 6.25759 14.1591 5.44876C13.8241 4.63992 13.333 3.90499 12.714 3.28593C12.0949 2.66688 11.36 2.17581 10.5511 1.84078C9.7423 1.50575 8.8754 1.33331 7.99992 1.33331V1.33331Z"
              fill="currentcolor"
            ></path>
          </svg>
          <span>View source code here</span>
        </button>
      </footer>
    </main>
  </div>
  );
}


export default App;
