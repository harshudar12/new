import React, { useState, useEffect } from 'react';
import { 
  Search, Menu, X, ArrowRight, Database, Palette, Code, ChevronRight, 
  Layers, Play, Zap, BarChart, Globe, ShieldCheck, Mail, MapPin, 
  Layout, Server, Hexagon, Triangle, Box, Star, Twitter, Linkedin, Facebook 
} from 'lucide-react';

// --- IMPORT IMAGES FROM PC ---
import heroImg from './assets/hero.png'; 
import project1Img from './assets/project1.jpg'; 
import project2Img from './assets/project2.jpg'; 
import founder1Img from './assets/founder1.jpg'; 
import founder2Img from './assets/founder2.jpg'; 

const App = () => {
  const [activePage, setActivePage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setActivePage(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Services', id: 'services' },
    { name: 'Process', id: 'process' },
    { name: 'Portfolio', id: 'portfolio' },
    { name: 'Founders', id: 'founders' },
    { name: 'Contact', id: 'contact' }
  ];

  // --- ASSETS ---
  const assets = {
    heroImage: heroImg, 
    projectThumb1: project1Img,
    projectFull1: project1Img,
    projectFull2: project2Img,
    founder1: founder1Img,
    founder2: founder2Img
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-900 via-[#050505] to-black text-white font-sans selection:bg-cyan-500 selection:text-black overflow-x-hidden font-inter">
      
      {/* --- GOD-TIER CSS ANIMATIONS --- */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-fade-up-1 { animation: fadeInUp 0.8s ease-out forwards; opacity: 0; animation-delay: 0.1s; }
        .glass-card {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.05);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
        }
        .glass-card:hover {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 0 30px rgba(6,182,212, 0.15);
        }
      `}</style>

      {/* NAVBAR */}
      <nav className={`fixed w-full z-50 top-0 left-0 px-4 md:px-8 py-4 transition-all duration-500 ${scrolled ? 'bg-black/60 backdrop-blur-xl border-b border-white/5 py-3' : 'py-6'}`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-2xl font-bold tracking-tighter cursor-pointer relative z-10 hover:scale-105 transition-transform" onClick={() => handleNavClick('home')}>
            Data<span className="text-cyan-400">X</span>Design.
          </div>
          
          <div className="hidden lg:flex items-center bg-white/5 backdrop-blur-md border border-white/10 rounded-full p-1 shadow-lg shadow-black/20">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activePage === link.id 
                  ? 'bg-white/10 text-white shadow-inner shadow-white/10' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 z-10">
             <button className="hidden md:flex px-6 py-2.5 rounded-full bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 text-sm font-bold text-white hover:shadow-lg hover:shadow-cyan-500/25 transition-all hover:scale-105 active:scale-95" onClick={() => handleNavClick('contact')}>
                Start a Project
             </button>
             <button className="lg:hidden text-white p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
             </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden fixed inset-0 bg-black/95 backdrop-blur-xl z-0 transition-all duration-500 ${mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
          <div className="flex flex-col items-center justify-center h-full gap-8 p-8">
            {navLinks.map((link) => (
              <button key={link.id} onClick={() => handleNavClick(link.id)} className="text-3xl font-bold text-gray-400 hover:text-white transition-colors">
                {link.name}
              </button>
            ))}
             <button className="mt-8 px-10 py-4 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 text-xl font-bold shadow-2xl shadow-cyan-500/30" onClick={() => handleNavClick('contact')}>
                Start a Project
             </button>
          </div>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 relative flex flex-col justify-center min-h-screen">
        
        {/* --- PAGE: HOME --- */}
        {activePage === 'home' && (
          <div className="flex flex-col w-full">
            
            {/* 1. HERO SECTION */}
            <div className="relative w-full h-auto min-h-[90vh] flex items-center justify-center pt-32 pb-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full h-full relative z-10 items-center">
                    
                    {/* LEFT COLUMN: Floating Cards */}
                    <div className="lg:col-span-3 flex flex-col justify-center gap-6 pl-2 md:pl-0 order-2 lg:order-1 relative z-20 animate-fade-up-1">
                        <div onClick={() => handleNavClick('services')} className="glass-card p-6 rounded-3xl cursor-pointer group transition-all duration-500">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="font-bold text-white group-hover:text-cyan-400 transition-colors">UI/UX Design</h3>
                                <div className="p-2 bg-white/5 rounded-lg group-hover:bg-cyan-500/20 transition-colors">
                                  <Palette size={20} className="text-cyan-400" />
                                </div>
                            </div>
                            <p className="text-xs text-gray-400 leading-relaxed mb-4">
                                Intuitive interfaces that simplify complex data flows.
                            </p>
                            <div className="w-full h-[1px] bg-white/10 mb-3"></div>
                            <div className="flex justify-end text-xs text-cyan-400 font-mono tracking-wide group-hover:translate-x-1 transition-transform">
                                VIEW_SERVICE &rarr;
                            </div>
                        </div>

                        <div onClick={() => handleNavClick('services')} className="glass-card p-6 rounded-3xl cursor-pointer group transition-all duration-500">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="font-bold text-white group-hover:text-purple-400 transition-colors">Data Eng.</h3>
                                <div className="p-2 bg-white/5 rounded-lg group-hover:bg-purple-500/20 transition-colors">
                                  <Database size={20} className="text-purple-400" />
                                </div>
                            </div>
                            <p className="text-xs text-gray-400 leading-relaxed mb-4">
                                Robust pipelines and cleaner data structures.
                            </p>
                            <div className="w-full h-[1px] bg-white/10 mb-3"></div>
                            <div className="flex justify-end text-xs text-purple-400 font-mono tracking-wide group-hover:translate-x-1 transition-transform">
                                VIEW_SERVICE &rarr;
                            </div>
                        </div>
                    </div>

                    {/* CENTER COLUMN: Illustration */}
                    <div className="lg:col-span-5 h-[400px] lg:h-[600px] relative flex items-center justify-center order-1 lg:order-2 animate-fade-up-1">
                       <div className="relative w-full h-full flex items-center justify-center">
                          <div className="absolute w-[350px] h-[350px] bg-gradient-to-tr from-cyan-500/20 via-blue-500/20 to-purple-600/20 rounded-full blur-[80px] animate-pulse"></div>
                          {/* HERO IMAGE */}
                          <img 
                            src={assets.heroImage} 
                            alt="3D Illustration" 
                            className="relative z-10 w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] animate-float"
                          />
                       </div>
                    </div>

                    {/* RIGHT COLUMN: Text & Buttons */}
                    <div className="lg:col-span-4 flex flex-col justify-center items-start lg:items-end text-left lg:text-right pr-2 md:pr-0 order-3 relative z-20 animate-fade-up-1">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6">
                           <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                            </span>
                           <span className="text-[10px] font-bold tracking-widest text-cyan-400 uppercase">Available for work</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-extrabold leading-[0.9] mb-6 tracking-tight">
                            We Build <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
                            Logic.
                            </span>
                        </h1>
                        <p className="text-gray-400 text-base mb-10 leading-relaxed max-w-sm lg:ml-auto">
                            A specialized duo merging <strong>Frontend Artistry</strong> with <strong>Data Science</strong>. We don't just make websites; we build intelligent systems.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button onClick={() => handleNavClick('portfolio')} className="group flex items-center justify-center gap-3 px-8 py-4 border border-white/10 bg-white/5 rounded-2xl text-white font-semibold hover:bg-white/10 hover:border-white/30 backdrop-blur-md transition-all">
                                View Work <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/>
                            </button>
                            <button onClick={() => handleNavClick('services')} className="px-8 py-4 bg-white text-black font-bold rounded-2xl hover:bg-gray-200 transition-all shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_rgba(255,255,255,0.5)] hover:-translate-y-1">
                                Services
                            </button>
                        </div>
                    </div>

                </div>

                {/* BOTTOM BAR: PROJECT PLAYER */}
                <div className="absolute bottom-0 left-0 w-full z-20 px-0 md:px-4 pb-4 animate-fade-up-1">
                    <div onClick={() => handleNavClick('portfolio')} className="glass-card p-2 rounded-2xl flex flex-col md:flex-row items-center cursor-pointer group hover:bg-white/10 transition-all duration-500">
                        <div className="relative w-full md:w-48 h-32 md:h-24 rounded-xl overflow-hidden shrink-0">
                            <img src={assets.projectThumb1} alt="Project" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform shadow-lg">
                                    <Play size={16} fill="white" className="text-white ml-1" />
                                </div>
                            </div>
                        </div>
                        <div className="flex-1 p-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                            <div>
                                <h4 className="text-sm font-bold text-white mb-1">Latest Project: Nexus Fintech Dashboard</h4>
                                <p className="text-xs text-gray-400">Engineered a Python ETL pipeline delivering real-time market data.</p>
                            </div>
                            <div className="hidden md:block border-l border-white/10 pl-8">
                                <h4 className="text-sm font-bold text-gray-300 mb-1">Previous: Supply Chain Tracker</h4>
                                <p className="text-xs text-gray-500">End-to-end system using Next.js and PostgreSQL.</p>
                            </div>
                        </div>
                        <div className="hidden md:flex px-6 h-16 items-center justify-center border-l border-white/5">
                            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-cyan-500/50 group-hover:bg-cyan-500/10 transition-all">
                                <ChevronRight size={20} className="text-gray-500 group-hover:text-cyan-400 transition-colors"/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 2. TRUST SECTION */}
            <div className="py-12 border-y border-white/5 bg-black/20 mt-12">
                <p className="text-center text-xs font-bold tracking-widest text-gray-500 uppercase mb-8">Trusted by data-driven companies</p>
                <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                    <div className="flex items-center gap-2 text-xl font-bold text-white cursor-default"><Hexagon size={24} className="text-cyan-500"/> TechFlow</div>
                    <div className="flex items-center gap-2 text-xl font-bold text-white cursor-default"><Triangle size={24} className="text-purple-500"/> Vertex AI</div>
                    <div className="flex items-center gap-2 text-xl font-bold text-white cursor-default"><Box size={24} className="text-blue-500"/> Cubical</div>
                    <div className="flex items-center gap-2 text-xl font-bold text-white cursor-default"><Layers size={24} className="text-green-500"/> Stacked</div>
                </div>
            </div>

            {/* 3. IMPACT METRICS */}
            <div className="py-24 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="glass-card p-10 rounded-[2.5rem] text-center group hover:-translate-y-2 transition-transform duration-500">
                    <h3 className="text-6xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600">20+</h3>
                    <p className="text-gray-400 font-medium tracking-wide">Enterprise Products Shipped</p>
                </div>
                <div className="glass-card p-10 rounded-[2.5rem] text-center group hover:-translate-y-2 transition-transform duration-500 delay-100">
                    <h3 className="text-6xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600">100TB</h3>
                    <p className="text-gray-400 font-medium tracking-wide">Data Processed Annually</p>
                </div>
                <div className="glass-card p-10 rounded-[2.5rem] text-center group hover:-translate-y-2 transition-transform duration-500 delay-200">
                    <h3 className="text-6xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600">24h</h3>
                    <p className="text-gray-400 font-medium tracking-wide">Average Response Time</p>
                </div>
            </div>

            {/* 4. TESTIMONIAL */}
            <div className="py-20 mb-20 relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-cyan-500/5 to-transparent blur-3xl -z-10"></div>
                <div className="max-w-4xl mx-auto text-center px-4">
                    <div className="flex justify-center mb-8">
                        {[1,2,3,4,5].map(i => <Star key={i} size={24} fill="#fbbf24" className="text-amber-400 drop-shadow-lg" />)}
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold mb-10 leading-tight">
                        "DataXDesign bridged the gap our internal team couldn't. <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Harsh's UI is stunning</span>, and <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Bhavik's pipeline is bulletproof</span>."
                    </h2>
                    <div className="flex items-center justify-center gap-6">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-700 to-black p-1 shadow-xl">
                            <div className="w-full h-full rounded-full bg-gray-800 overflow-hidden">
                                <div className="w-full h-full flex items-center justify-center bg-gray-700 text-xs text-gray-400">IMG</div>
                            </div> 
                        </div>
                        <div className="text-left">
                            <p className="font-bold text-white text-lg">Prajwal Jadhav</p>
                            <p className="text-sm text-cyan-400 font-medium">CEO, Art Vista Pvt.ltd.</p>
                        </div>
                    </div>
                </div>
            </div>

          </div>
        )}

        {/* --- PAGE: SERVICES (RESTORED) --- */}
        {activePage === 'services' && (
          <div className="animate-fade-up-1 pt-32 pb-20">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6">The <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Duo-Specialization</span> Advantage.</h2>
              <p className="text-xl text-gray-400 leading-relaxed">
                Most agencies are either "creatives" who can't code complex logic, or "backend shops" that build ugly interfaces. We are the rare hybrid that excels at both.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 lg:gap-12 px-4 md:px-0">
              <div className="glass-card p-10 rounded-[2.5rem] relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px] -z-10 group-hover:bg-cyan-500/20 transition-all"></div>
                <Palette size={56} className="text-cyan-400 mb-8" />
                <h3 className="text-3xl font-bold mb-4">UI/UX & Frontend Engineering</h3>
                <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                  We don't just make it look good; we make it work flawlessly. We build design systems and high-performance frontend architectures.
                </p>
                <ul className="space-y-4 text-gray-300">
                  <li className="flex items-center gap-3"><Zap size={20} className="text-cyan-500"/> <span className="font-medium">React.js / Next.js Applications</span></li>
                  <li className="flex items-center gap-3"><Layout size={20} className="text-cyan-500"/> <span className="font-medium">Complex Interactive Dashboards</span></li>
                  <li className="flex items-center gap-3"><Globe size={20} className="text-cyan-500"/> <span className="font-medium">Enterprise Design Systems</span></li>
                </ul>
              </div>

              <div className="glass-card p-10 rounded-[2.5rem] relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px] -z-10 group-hover:bg-purple-500/20 transition-all"></div>
                <Database size={56} className="text-purple-400 mb-8" />
                <h3 className="text-3xl font-bold mb-4">Data Engineering & Intelligence</h3>
                <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                  Beautiful data is useless if it's inaccurate. We architect the backend infrastructure to ensure your data is clean, fast, and secure.
                </p>
                <ul className="space-y-4 text-gray-300">
                  <li className="flex items-center gap-3"><Server size={20} className="text-purple-500"/> <span className="font-medium">Scalable ETL/ELT Pipelines</span></li>
                  <li className="flex items-center gap-3"><BarChart size={20} className="text-purple-500"/> <span className="font-medium">Real-time Analytics</span></li>
                  <li className="flex items-center gap-3"><ShieldCheck size={20} className="text-purple-500"/> <span className="font-medium">Data Warehouse Optimization</span></li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* --- PAGE: PROCESS (REDESIGNED) --- */}
        {activePage === 'process' && (
          <div className="animate-fade-up-1 pt-32 pb-20 max-w-5xl mx-auto px-4">
             <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-extrabold mb-6">The Blueprint for <span className="text-cyan-400">Success.</span></h2>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">Our methodology is designed to cut through ambiguity and deliver tangible results quickly.</p>
             </div>
             
             <div className="relative">
                {/* VIBRANT GRADIENT LINE */}
                <div className="absolute left-[39px] md:left-[39px] top-0 bottom-0 w-[3px] bg-gradient-to-b from-cyan-500 via-purple-500 to-transparent rounded-full opacity-70"></div>

                <div className="space-y-12">
                    {[
                        { id: '01', title: 'Discovery & Audit', desc: 'We audit your data sources, define KPIs, and map out user journeys.', icon: <Search size={22}/>, color: 'cyan', glow: 'shadow-[0_0_20px_rgba(6,182,212,0.4)]' },
                        { id: '02', title: 'Dual-Track Architecture', desc: 'Harsh prototypes the UI/UX while Bhavik designs the database schema.', icon: <Layers size={22}/>, color: 'purple', glow: 'shadow-[0_0_20px_rgba(168,85,247,0.4)]' },
                        { id: '03', title: 'Parallel Development', desc: 'React frontend developed alongside Python/SQL backend pipelines.', icon: <Code size={22}/>, color: 'blue', glow: 'shadow-[0_0_20px_rgba(59,130,246,0.4)]' },
                        { id: '04', title: 'Testing & Deployment', desc: 'Rigorous testing ensures data accuracy. Cloud deployment and documentation.', icon: <ShieldCheck size={22}/>, color: 'green', glow: 'shadow-[0_0_20px_rgba(34,197,94,0.4)]' }
                    ].map((step, index) => (
                        <div key={index} className="relative flex gap-8 group">
                            {/* Icon Circle */}
                            <div className={`shrink-0 w-20 h-20 rounded-full bg-[#0a0a0a] border-2 border-${step.color}-500/30 flex items-center justify-center text-${step.color}-400 z-10 ${step.glow} transition-transform group-hover:scale-110`}>
                                {step.icon}
                            </div>
                            
                            {/* Card Content */}
                            <div className={`glass-card flex-1 p-8 rounded-3xl border-l-4 border-l-${step.color}-500 hover:bg-white/5 transition-all group-hover:translate-x-2`}>
                                <div className={`text-xs font-bold tracking-widest text-${step.color}-400 mb-2 uppercase`}>Step {step.id}</div>
                                <h3 className="text-2xl font-bold mb-3 text-white">{step.title}</h3>
                                <p className="text-gray-400 text-lg leading-relaxed">{step.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
             </div>
          </div>
        )}

        {/* --- PAGE: PORTFOLIO (RESTORED) --- */}
        {activePage === 'portfolio' && (
          <div className="animate-fade-up-1 pt-32 pb-20 px-4">
             <div className="text-center max-w-3xl mx-auto mb-16">
                 <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Proven <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Results.</span></h2>
             </div>

             <div className="grid lg:grid-cols-2 gap-10">
                <div className="glass-card rounded-[2.5rem] overflow-hidden group hover:-translate-y-2 transition-transform duration-500">
                    <div className="h-64 md:h-80 overflow-hidden relative">
                        <img src={assets.projectFull1} alt="Fintech Project" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
                    </div>
                    <div className="p-8">
                        <h3 className="text-2xl font-bold mb-4 group-hover:text-cyan-400 transition-colors">Nexus Market Analytics</h3>
                        <p className="text-gray-400 mb-6 leading-relaxed">Highly optimized Python backend feeding a React frontend via WebSockets.</p>
                        <div className="flex flex-wrap gap-3 text-sm font-mono text-gray-500 border-t border-white/10 pt-6">
                            <span className="flex items-center gap-1"><Code size={14}/> React</span>
                            <span className="flex items-center gap-1"><Database size={14}/> Python</span>
                        </div>
                    </div>
                </div>

                 <div className="glass-card rounded-[2.5rem] overflow-hidden group hover:-translate-y-2 transition-transform duration-500">
                    <div className="h-64 md:h-80 overflow-hidden relative">
                        <img src={assets.projectFull2} alt="Supply Chain Project" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
                    </div>
                    <div className="p-8">
                        <h3 className="text-2xl font-bold mb-4 group-hover:text-purple-400 transition-colors">Orbit Supply Chain Tracker</h3>
                        <p className="text-gray-400 mb-6 leading-relaxed">End-to-end system using Next.js and a PostgreSQL database designed for rapid scaling.</p>
                        <div className="flex flex-wrap gap-3 text-sm font-mono text-gray-500 border-t border-white/10 pt-6">
                            <span className="flex items-center gap-1"><Code size={14}/> Next.js</span>
                            <span className="flex items-center gap-1"><Database size={14}/> Postgres</span>
                        </div>
                    </div>
                </div>
             </div>
          </div>
        )}

        {/* --- PAGE: FOUNDERS --- */}
        {activePage === 'founders' && (
          <div className="animate-fade-up-1 pt-32 pb-20">
              <div className="text-center max-w-3xl mx-auto mb-20">
                <h2 className="text-5xl font-extrabold mb-6">The <span className="text-white">Architects.</span></h2>
              </div>
              <div className="flex flex-col md:flex-row gap-12 justify-center px-4">
                  <div className="glass-card p-10 rounded-[3rem] text-center hover:border-cyan-500/30 transition-all relative overflow-hidden max-w-md w-full group">
                      <div className="w-48 h-48 mx-auto mb-8 rounded-full p-1 bg-gradient-to-br from-cyan-400 to-blue-600 overflow-hidden shadow-2xl shadow-cyan-900/40 group-hover:scale-105 transition-transform duration-500">
                        <img src={assets.founder1} alt="Harsh Udar" className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-500" />
                      </div>
                      <h3 className="text-3xl font-bold mb-2">Harsh Udar</h3>
                      <p className="text-cyan-400 font-bold mb-6 tracking-wide uppercase text-xs">Co-Founder & Lead Frontend Architect</p>
                      <p className="text-gray-400 leading-relaxed">Obsessed with pixel-perfection. Translating complex requirements into clean, maintainable React code.</p>
                  </div>
                   
                   <div className="glass-card p-10 rounded-[3rem] text-center hover:border-purple-500/30 transition-all relative overflow-hidden max-w-md w-full group">
                      <div className="w-48 h-48 mx-auto mb-8 rounded-full p-1 bg-gradient-to-br from-purple-400 to-pink-600 overflow-hidden shadow-2xl shadow-purple-900/40 group-hover:scale-105 transition-transform duration-500">
                        <img src={assets.founder2} alt="Bhavik Nagre" className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-500" />
                      </div>
                      <h3 className="text-3xl font-bold mb-2">Bhavik Nagre</h3>
                      <p className="text-purple-400 font-bold mb-6 tracking-wide uppercase text-xs">Co-Founder & Lead Data Engineer</p>
                      <p className="text-gray-400 leading-relaxed">Master of the backend. Designing databases and APIs that ensure your application is fast and scalable.</p>
                  </div>
              </div>
          </div>
        )}

        {/* --- PAGE: CONTACT --- */}
        {activePage === 'contact' && (
          <div className="animate-fade-up-1 pt-32 pb-20 max-w-6xl mx-auto px-4">
             <div className="glass-card p-8 md:p-16 rounded-[3rem] shadow-2xl relative overflow-hidden">
                <div className="grid md:grid-cols-2 gap-16">
                    <div className="flex flex-col justify-between">
                        <div>
                            <h2 className="text-5xl font-extrabold mb-8 leading-tight">Ready to build <br/>something <span className="text-cyan-400">intelligent?</span></h2>
                            <p className="text-gray-400 text-xl mb-12">Tell us about your data challenges. We usually reply within 24 hours.</p>
                        </div>
                        <div className="space-y-8">
                            <div className="flex items-center gap-6 group">
                                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-cyan-500/50 group-hover:bg-cyan-500/10 transition-all">
                                    <Mail size={28} className="text-cyan-400"/>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Email Us</p>
                                    <p className="text-white text-lg font-medium">dataxdesign26@gmail.com</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6 group">
                                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-purple-500/50 group-hover:bg-purple-500/10 transition-all">
                                    <MapPin size={28} className="text-purple-400"/>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Location</p>
                                    <p className="text-white text-lg font-medium">Pune, India</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white/5 p-8 rounded-[2rem] border border-white/10">
                        <form className="space-y-6">
                            <div>
                                <label className="block text-sm text-gray-400 mb-2 ml-1">Your Name</label>
                                <input type="text" className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all placeholder:text-gray-600"/>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-2 ml-1">Email Address</label>
                                <input type="email" className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all placeholder:text-gray-600"/>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-2 ml-1">Project Details</label>
                                <textarea rows="4" className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none resize-none transition-all placeholder:text-gray-600"></textarea>
                            </div>
                            <button className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 py-5 rounded-xl font-bold text-lg text-white hover:shadow-2xl hover:shadow-cyan-500/20 hover:-translate-y-1 transition-all">Send Message</button>
                        </form>
                    </div>
                </div>
             </div>
          </div>
        )}

      </main>

       {/* PREMIUM FOOTER */}
       <footer className="border-t border-white/5 bg-black/80 backdrop-blur-xl pt-16 pb-8 text-center relative z-50">
            <div className="max-w-7xl mx-auto px-8">
                <div className="grid md:grid-cols-4 gap-12 mb-16 text-left">
                    <div className="col-span-2">
                        <div className="text-3xl font-bold tracking-tighter mb-4">
                            Data<span className="text-cyan-400">X</span>Design.
                        </div>
                        <p className="text-gray-500 text-sm max-w-sm leading-relaxed">
                            The specialized agency bridging the gap between Data Engineering and UI/UX Design. We build intelligent systems that look as good as they perform.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold text-white mb-6">Explore</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><button onClick={() => handleNavClick('services')} className="hover:text-cyan-400 transition-colors">Services</button></li>
                            <li><button onClick={() => handleNavClick('portfolio')} className="hover:text-cyan-400 transition-colors">Portfolio</button></li>
                            <li><button onClick={() => handleNavClick('process')} className="hover:text-cyan-400 transition-colors">Process</button></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-white mb-6">Connect</h4>
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-cyan-500 hover:text-white transition-all cursor-pointer"><Twitter size={18}/></div>
                            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all cursor-pointer"><Linkedin size={18}/></div>
                            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-purple-600 hover:text-white transition-all cursor-pointer"><Facebook size={18}/></div>
                        </div>
                    </div>
                </div>
                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
                    <p>&copy; 2026 DataXDesign Studio. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <span className="hover:text-gray-400 cursor-pointer">Privacy Policy</span>
                        <span className="hover:text-gray-400 cursor-pointer">Terms of Service</span>
                    </div>
                </div>
            </div>
        </footer>

    </div>
  );
};

export default App;