import React from 'react';
import cvFile from './assets/JohnPaul_Espano_CV.pdf';

import heroImage from './assets/hero-image.png'; 
import profilePic from './assets/profile-pic.png'; 

function App() {
  return (
    <div className="bg-zinc-900 text-zinc-300 font-sans selection:bg-orange-500 selection:text-white">
      
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-zinc-900/80 border-b border-zinc-800">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-orange-500 font-bold text-xl tracking-wider">Portfolio</span>
          <div className="hidden md:flex space-x-6 text-sm font-medium">
            <a href="#about" className="hover:text-orange-400 transition-colors">About Me</a>
            <a href="#education" className="hover:text-orange-400 transition-colors">Education</a>
            <a href="#skills" className="hover:text-orange-400 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-orange-400 transition-colors">Projects</a>
          </div>
        </div>
      </nav>

      {/* Hero Section - UPDATED WITH LANDSCAPE PHOTO */}
      <header className="max-w-5xl mx-auto px-6 py-32 min-h-[80vh] relative flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Subtle Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-orange-600/5 blur-[120px] rounded-full pointer-events-none"></div>
        
        {/* Left Column: Text */}
        <div className="flex-1 relative z-10 w-full">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4">
            Hello, I am <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-600">
              John Paul A. Espano
            </span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-zinc-400 font-medium mb-6">
            Full-Stack & Backend Developer
          </h2>
          <p className="max-w-xl text-lg text-zinc-400 mb-10 leading-relaxed">
            Driven by a passion for robust architecture and creative problem-solving, I specialize in building efficient, scalable web applications and seamless backend systems.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="px-6 py-3 bg-orange-600 hover:bg-orange-500 text-white font-semibold rounded-lg transition-all shadow-[0_0_20px_rgba(234,88,12,0.2)]">
              View My Work
            </a>
            <a href={cvFile} download="JohnPaul_Espano_CV.pdf" className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-semibold rounded-lg border border-zinc-700 transition-all flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download CV
            </a>
          </div>
        </div>

       {/* Right Column: Portrait Image */}
        <div className="flex-1 relative z-10 w-full flex justify-center md:justify-end">
           <div className="relative w-72 md:w-80 aspect-[4/5] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-zinc-800 group">
              <div className="absolute inset-0 bg-orange-500/10 group-hover:bg-transparent transition-colors duration-500 z-10 mix-blend-overlay"></div>
              <img 
                src={profilePic} 
                alt="John Paul Espano portrait" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
           </div>
        </div>
      </header>

      {/* About Me - UPDATED WITH PORTRAIT PHOTO */}
      <section id="about" className="bg-zinc-950/50 py-20 border-y border-zinc-800 scroll-mt-20">
        <div className="max-w-5xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-white mb-12 border-l-4 border-orange-500 pl-4">Who I Am</h3>
          
          <div className="flex flex-col md:flex-row gap-12 items-center">
            {/* Left Column: Landscape Image */}
            <div className="w-full md:w-1/2 flex justify-center md:justify-start">
              <div className="relative w-full max-w-md aspect-[4/3] rounded-xl overflow-hidden shadow-xl border-2 border-zinc-800 rotate-2 hover:rotate-0 transition-transform duration-300">
                 <img 
                   src={heroImage} 
                   alt="John Paul Espano working" 
                   className="w-full h-full object-cover"
                 />
              </div>
            </div>

            {/* Right Column: Text */}
            <div className="w-full md:w-2/3 text-zinc-400 leading-relaxed space-y-6">
              <p>
                I am a proactive developer who thrives on turning complex logic into streamlined digital experiences. Whether I'm designing a database or building a responsive UI, I love the process of bringing ideas to life through code. Above all, my faith and love for God ground me, driving my commitment to integrity and community.
              </p>
              <p>
                Beyond coding, I am an avid explorer of complex systems—whether that's analyzing intricate game mechanics in my spare time or finding rhythm in J-Pop. These hobbies fuel my analytical thinking and my ultimate goal of merging software engineering with interactive entertainment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Skills */}
      <section className="bg-zinc-800/20 py-20 border-y border-zinc-800">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-16">
          
          {/* Education */}
          <div id="education" className="scroll-mt-20">
            <h3 className="text-3xl font-bold text-white mb-8 border-l-4 border-orange-500 pl-4">Academic Background</h3>
            <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 shadow-sm hover:border-orange-500/30 transition-colors">
              <h4 className="text-xl font-bold text-orange-400">Computer Communication Development Institute (CCDI)</h4>
              <p className="text-white font-medium mt-1">Bachelor of Science in Computer Science</p>
              <p className="text-zinc-500 text-sm mt-2 mb-4">Expected Graduation: June 2026</p>
              <div className="pt-4 border-t border-zinc-800">
                <p className="text-sm text-zinc-400">
                  <strong className="text-zinc-300 block mb-2">Relevant Coursework:</strong> 
                  Data Structures, Algorithms, Database Management, Object-Oriented Programming
                </p>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div id="skills" className="scroll-mt-20">
            <h3 className="text-3xl font-bold text-white mb-8 border-l-4 border-orange-500 pl-4">My Tech Stack</h3>
            <div className="space-y-6">
              <div>
                <span className="block text-sm font-semibold text-zinc-400 mb-3">Backend & Core Languages</span>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1.5 bg-zinc-800 text-orange-400 border border-orange-900/30 rounded-md text-sm font-medium">Python</span>
                  <span className="px-3 py-1.5 bg-zinc-800 text-orange-400 border border-orange-900/30 rounded-md text-sm font-medium">Java</span>
                  <span className="px-3 py-1.5 bg-zinc-800 text-orange-400 border border-orange-900/30 rounded-md text-sm font-medium">C++</span>
                  <span className="px-3 py-1.5 bg-zinc-800 text-orange-400 border border-orange-900/30 rounded-md text-sm font-medium">C#</span>
                  <span className="px-3 py-1.5 bg-zinc-800 text-orange-400 border border-orange-900/30 rounded-md text-sm font-medium">Node.js</span>
                </div>
              </div>
              <div>
                <span className="block text-sm font-semibold text-zinc-400 mb-3">Frontend Development</span>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1.5 bg-zinc-800 text-zinc-300 border border-zinc-700 rounded-md text-sm font-medium">React</span>
                  <span className="px-3 py-1.5 bg-zinc-800 text-zinc-300 border border-zinc-700 rounded-md text-sm font-medium">Vite</span>
                  <span className="px-3 py-1.5 bg-zinc-800 text-zinc-300 border border-zinc-700 rounded-md text-sm font-medium">Tailwind CSS</span>
                  <span className="px-3 py-1.5 bg-zinc-800 text-zinc-300 border border-zinc-700 rounded-md text-sm font-medium">JavaScript (ES6+)</span>
                </div>
              </div>
              <div>
                <span className="block text-sm font-semibold text-zinc-400 mb-3">Databases & Tools</span>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1.5 bg-zinc-800 text-zinc-300 border border-zinc-700 rounded-md text-sm font-medium">Supabase</span>
                  <span className="px-3 py-1.5 bg-zinc-800 text-zinc-300 border border-zinc-700 rounded-md text-sm font-medium">MongoDB</span>
                  <span className="px-3 py-1.5 bg-zinc-800 text-zinc-300 border border-zinc-700 rounded-md text-sm font-medium">SQL</span>
                  <span className="px-3 py-1.5 bg-zinc-800 text-zinc-300 border border-zinc-700 rounded-md text-sm font-medium">Git</span>
                  <span className="px-3 py-1.5 bg-zinc-800 text-zinc-300 border border-zinc-700 rounded-md text-sm font-medium">Excel</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-5xl mx-auto px-6 py-24 scroll-mt-10">
        <h3 className="text-3xl font-bold text-white mb-10 border-l-4 border-orange-500 pl-4">Featured Work</h3>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Project Card 1 */}
          <div className="group bg-zinc-800/40 rounded-xl p-8 border border-zinc-800 hover:border-orange-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(234,88,12,0.05)] flex flex-col h-full">
            <h4 className="text-2xl font-bold text-white mb-3 group-hover:text-orange-400 transition-colors">Go Green Inventory</h4>
            <div className="flex flex-wrap gap-2 mb-5">
              <span className="text-xs font-semibold text-orange-400/90 bg-orange-500/10 px-2.5 py-1 rounded-md">React</span>
              <span className="text-xs font-semibold text-orange-400/90 bg-orange-500/10 px-2.5 py-1 rounded-md">Tailwind</span>
              <span className="text-xs font-semibold text-orange-400/90 bg-orange-500/10 px-2.5 py-1 rounded-md">Node.js</span>
              <span className="text-xs font-semibold text-orange-400/90 bg-orange-500/10 px-2.5 py-1 rounded-md">Supabase</span>
            </div>
            <p className="text-zinc-400 text-sm mb-8 leading-relaxed flex-grow">
              A full-stack solar-themed inventory management system featuring role-based access (Admin/User) and a real-time database, optimized for tracking energy components efficiently.
            </p>
            <div className="flex gap-5 mt-auto pt-4 border-t border-zinc-800/50">
              <a href="https://gogreeninventory.vercel.app" target="_blank" rel="noreferrer" className="text-sm font-medium text-zinc-300 hover:text-orange-500 transition-colors flex items-center gap-1">
                Live Demo <span className="text-lg leading-none">&rarr;</span>
              </a>
            </div>
          </div>

          {/* Project Card 2 */}
          <div className="group bg-zinc-800/40 rounded-xl p-8 border border-zinc-800 hover:border-orange-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(234,88,12,0.05)] flex flex-col h-full">
            <h4 className="text-2xl font-bold text-white mb-3 group-hover:text-orange-400 transition-colors">Personal Expense Tracker</h4>
            <div className="flex flex-wrap gap-2 mb-5">
              <span className="text-xs font-semibold text-orange-400/90 bg-orange-500/10 px-2.5 py-1 rounded-md">React</span>
              <span className="text-xs font-semibold text-orange-400/90 bg-orange-500/10 px-2.5 py-1 rounded-md">Tailwind</span>
              <span className="text-xs font-semibold text-orange-400/90 bg-orange-500/10 px-2.5 py-1 rounded-md">JavaScript</span>
            </div>
            <p className="text-zinc-400 text-sm mb-8 leading-relaxed flex-grow">
              A responsive web application designed to track and categorize personal spending patterns, focusing on clear data visualization for food, transportation, and subscription expenses.
            </p>
            <div className="flex gap-5 mt-auto pt-4 border-t border-zinc-800/50">
              <a href="https://jpspendings.vercel.app" target="_blank" rel="noreferrer" className="text-sm font-medium text-zinc-300 hover:text-orange-500 transition-colors flex items-center gap-1">
                Live Demo <span className="text-lg leading-none">&rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 bg-zinc-900/50">
        <div className="max-w-5xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center md:items-start gap-8 text-center md:text-left">
          <div>
            <h3 className="text-xl font-bold text-white mb-2 tracking-wide">Let's build something great.</h3>
            <p className="text-zinc-400 text-sm mb-5">Sorsogn City, Bicol, Philippines</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-5">
              <a href="mailto:espanojohnpaul28@gmail.com" className="text-zinc-400 hover:text-orange-400 transition-colors text-sm font-medium">Email</a>
              <a href="https://www.linkedin.com/in/brave-black-bb39143ba" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-orange-400 transition-colors text-sm font-medium">LinkedIn</a>
              <a href="https://github.com/OwOner" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-orange-400 transition-colors text-sm font-medium">GitHub</a>
            </div>
          </div>
          <div className="md:text-right max-w-sm">
            <p className="text-zinc-500 text-sm italic mb-4 leading-relaxed">
              "If anyone would come after me, let him deny himself and take up his cross daily and follow me." <br/>— Luke 9:23
            </p>
            <p className="text-zinc-600 text-xs tracking-wider uppercase">&copy; 2026 John Paul A. Espano. All Rights Reserved.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;