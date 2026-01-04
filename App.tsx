
import React, { useState, useEffect, useRef } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  Code2, 
  Brain, 
  Cpu, 
  ChevronRight, 
  Terminal,
  Award,
  BookOpen,
  Trophy,
  Heart,
  Send,
  CheckCircle2,
  Share2,
  AlertCircle,
  Globe,
  Zap,
  Sparkles,
  Layers,
  FileText,
  UserCheck,
  Search,
  AlignLeft,
  ShoppingCart,
  TrendingUp,
  Scale,
  Gavel,
  Droplets,
  Briefcase,
  Bot,
  Shield,
  Bike,
  X,
  Loader2,
  User,
  ExternalLink,
  Database,
  Server,
  Wrench,
  Activity,
  GraduationCap,
  Calendar,
  ArrowDown
} from 'lucide-react';
import { personalInfo, skillGroups, projects, certifications, education, codingProfiles, achievements, hobbies } from './data';
import { Project } from './types';

const FORMSPREE_ID = 'xpqwovjb'; 

const Skeleton = ({ className }: { className: string }) => (
  <div className={`animate-pulse bg-slate-800/50 rounded ${className}`}></div>
);

const BinaryRain = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width: number;
    let height: number;
    let columns: number;
    let drops: number[];
    const fontSize = 16;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = canvas.parentElement?.offsetHeight || 800;
      columns = Math.floor(width / fontSize);
      drops = new Array(columns).fill(0).map(() => Math.random() * -100);
    };

    resize();

    let animationFrameId: number;
    let lastTime = 0;
    const fps = 30; 
    const interval = 1000 / fps;

    const draw = (currentTime: number) => {
      animationFrameId = requestAnimationFrame(draw);

      const delta = currentTime - lastTime;
      if (delta < interval) return;
      lastTime = currentTime - (delta % interval);

      ctx.fillStyle = 'rgba(2, 6, 23, 0.15)';
      ctx.fillRect(0, 0, width, height);

      ctx.font = `bold ${fontSize}px JetBrains Mono`;

      for (let i = 0; i < drops.length; i++) {
        const text = Math.random() > 0.5 ? '1' : '0';
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillStyle = Math.random() > 0.95 ? 'rgba(147, 197, 253, 0.5)' : 'rgba(59, 130, 246, 0.25)'; 
        ctx.fillText(text, x, y);

        if (y > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    animationFrameId = requestAnimationFrame(draw);

    const handleResize = () => {
      resize();
    };

    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none transition-opacity duration-1000 z-0" />;
};

const ProjectSkeleton = () => (
  <div className="glass-card rounded-2xl overflow-hidden border border-white/5 flex flex-col h-full">
    <Skeleton className="h-48 w-full rounded-none" />
    <div className="p-6 space-y-4">
      <Skeleton className="h-6 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
      <div className="flex gap-2">
        <Skeleton className="h-4 w-12" />
        <Skeleton className="h-4 w-12" />
        <Skeleton className="h-4 w-12" />
      </div>
      <Skeleton className="h-4 w-24 pt-4" />
    </div>
  </div>
);

const CategoryIcon = ({ category, className }: { category: string; className?: string }) => {
  switch (category) {
    case 'AI/ML':
      return <Brain className={className} size={20} />;
    case 'Full-Stack':
      return <Briefcase className={className} size={20} />;
    case 'IoT':
      return <Cpu className={className} size={20} />;
    default:
      return <Layers className={className} size={20} />;
  }
};

const ProjectIcon = ({ title }: { title: string }) => {
  const lowTitle = title.toLowerCase();
  
  if (lowTitle.includes("document") || lowTitle.includes("planner")) {
    return (
      <div className="relative flex items-center justify-center h-full w-full">
        <FileText className="w-16 h-16 text-blue-500/40 animate-float" />
        <Sparkles className="absolute w-10 h-10 text-blue-400 animate-float-delayed" />
      </div>
    );
  }
  if (lowTitle.includes("resume") || lowTitle.includes("job")) {
    return (
      <div className="relative flex items-center justify-center h-full w-full">
        <Briefcase className="w-16 h-16 text-purple-500/40 animate-float" />
        <UserCheck className="absolute w-10 h-10 text-purple-400 animate-float-delayed" />
      </div>
    );
  }
  if (lowTitle.includes("summarizer") || lowTitle.includes("text")) {
    return (
      <div className="relative flex items-center justify-center h-full w-full">
        <AlignLeft className="w-16 h-16 text-cyan-500/40 animate-float" />
        <Zap className="absolute w-10 h-10 text-cyan-400 animate-float-delayed" />
      </div>
    );
  }
  if (lowTitle.includes("legal")) {
    return (
      <div className="relative flex items-center justify-center h-full w-full">
        <Scale className="w-16 h-16 text-amber-500/40 animate-float" />
        <Gavel className="absolute w-10 h-10 text-amber-400 animate-float-delayed" />
      </div>
    );
  }
  if (lowTitle.includes("shopify") || lowTitle.includes("analytics")) {
    return (
      <div className="relative flex items-center justify-center h-full w-full">
        <ShoppingCart className="w-16 h-16 text-green-500/40 animate-float" />
        <TrendingUp className="absolute w-10 h-10 text-green-400 animate-float-delayed" />
      </div>
    );
  }
  if (lowTitle.includes("water") || lowTitle.includes("classification")) {
    return (
      <div className="relative flex items-center justify-center h-full w-full">
        <Droplets className="w-16 h-16 text-blue-400/40 animate-float" />
        <CheckCircle2 className="absolute w-10 h-10 text-blue-300 animate-float-delayed" />
      </div>
    );
  }
  if (lowTitle.includes("helmet")) {
    return (
      <div className="relative flex items-center justify-center h-full w-full">
        <Shield className="w-16 h-16 text-red-500/40 animate-float" />
        <Bike className="absolute w-10 h-10 text-red-400 animate-float-delayed" />
      </div>
    );
  }

  return (
    <div className="relative flex items-center justify-center h-full w-full">
      <Layers className="w-16 h-16 text-slate-500/40 animate-float" />
    </div>
  );
};

const SkillCategoryIcon = ({ category }: { category: string }) => {
  switch (category) {
    case "Programming Languages": return <Code2 className="w-5 h-5 text-blue-400" />;
    case "Backend & Frameworks": return <Server className="w-5 h-5 text-purple-400" />;
    case "AI/ML & Data Science": return <Brain className="w-5 h-5 text-cyan-400" />;
    case "Tools & Deployment": return <Wrench className="w-5 h-5 text-amber-400" />;
    default: return <Layers className="w-5 h-5 text-slate-400" />;
  }
};

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'All' | 'Full-Stack' | 'AI/ML' | 'IoT'>('All');
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [activeSection, setActiveSection] = useState('about');
  const [imgError, setImgError] = useState(false);
  const [senderName, setSenderName] = useState('');
  
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);

    const handleScroll = () => {
      const sections = ['about', 'projects', 'education', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (e: React.MouseEvent | React.TouchEvent, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  const filteredProjects = activeTab === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState('sending');
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    setSenderName(name);

    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      });
      if (response.ok) {
        setFormState('sent');
        (e.target as HTMLFormElement).reset();
        setTimeout(() => setFormState('idle'), 7000);
      } else {
        throw new Error('Submission failed');
      }
    } catch (err) {
      setFormState('error');
      setTimeout(() => setFormState('idle'), 5000);
    }
  };

  const handleShare = async (project: Project) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: project.title,
          text: project.description,
          url: project.link || window.location.href,
        });
      } catch {}
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-blue-500/30">
      <nav className="fixed top-0 w-full z-50 glass-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <span className="text-xl font-bold gradient-text mono">{"<JASWANTH />"}</span>
            <div className="hidden md:flex space-x-8 text-sm font-medium">
              {['about', 'projects', 'education', 'skills', 'contact'].map((id) => (
                <button 
                  key={id}
                  onClick={(e) => scrollToSection(e, id)}
                  className={`relative py-1 uppercase tracking-widest text-[10px] transition-all ${
                    activeSection === id ? 'text-blue-400 font-bold' : 'hover:text-blue-300 text-slate-400'
                  }`}
                >
                  {id}
                  {activeSection === id && <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-blue-500 rounded-full"></span>}
                </button>
              ))}
            </div>
            <div className="flex items-center space-x-4">
              <a href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} className="hover:text-blue-400 transition-colors text-slate-400" /></a>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} className="hover:text-blue-400 transition-colors text-slate-400" /></a>
            </div>
          </div>
        </div>
      </nav>

      <section id="about" className="pt-32 pb-20 px-4 relative overflow-hidden">
        <BinaryRain />
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-widest">
              Open for Internships & Junior Roles
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
              Engineering <span className="gradient-text">Intelligent</span> Solutions.
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed max-w-2xl">
              I'm <span className="text-slate-100 font-semibold">{personalInfo.name}</span>, a B.Tech student at VIT-AP University
              currently seeking <span className="text-blue-400 font-mono">Full-Stack Internships</span> and 
              <span className="text-purple-400 font-mono"> AI/ML Roles</span>.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href={personalInfo.cvLink} 
                target="_blank"
                rel="noreferrer"
                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-all flex items-center gap-2 shadow-lg shadow-blue-500/25"
              >
                <FileText size={18} />
                View Resume
              </a>
              <button onClick={(e) => scrollToSection(e, 'projects')} className="px-8 py-4 glass-card hover:bg-slate-800/50 text-white font-bold rounded-lg transition-all border border-white/20">
                View My Projects
              </button>
            </div>
          </div>
          
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:opacity-100 group-hover:duration-200"></div>
            
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border-2 border-blue-500/30 shadow-2xl bg-slate-900 rotate-2 hover:rotate-0 transition-all duration-700 flex items-center justify-center relative">
                
                {imgError ? (
                  <div className="flex flex-col items-center gap-4 text-slate-500">
                    <User size={64} />
                    <span className="text-[10px] uppercase font-bold tracking-widest">Image Unavailable</span>
                  </div>
                ) : (
                  <>
                    <img 
                      src={personalInfo.profilePic} 
                      alt="Jaswanth" 
                      className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700" 
                      onError={() => setImgError(true)}
                    />
                    
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-blue-400/50 shadow-[0_0_15px_rgba(59,130,246,0.8)] animate-[scan_3s_linear_infinite] pointer-events-none"></div>
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none group-hover:opacity-5 transition-opacity"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent pointer-events-none"></div>
                  </>
                )}
              </div>
              
              <div className="absolute -top-4 -left-4 glass-card px-4 py-2 rounded-lg border-blue-500/20 backdrop-blur-xl animate-float flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]"></div>
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-blue-300">Sys: Open for Roles</span>
              </div>

              <div className="absolute -bottom-4 -right-4 glass-card p-4 rounded-xl border-blue-500/20 animate-float-delayed shadow-xl">
                <div className="flex flex-col items-center gap-1">
                  <Activity className="text-blue-400 w-6 h-6" />
                  <span className="text-[8px] font-bold text-slate-500 uppercase">Seeking Internship</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <h2 className="text-3xl font-bold uppercase tracking-[0.2em] text-slate-500">Projects & <span className="text-blue-400 font-mono">Research</span></h2>
            <div className="flex gap-2 bg-slate-900/50 p-1 rounded-xl">
              {['All', 'Full-Stack', 'AI/ML', 'IoT'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${
                    activeTab === tab ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-slate-800 text-slate-400'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {isLoading ? [1,2,3].map(i => <ProjectSkeleton key={i} />) : filteredProjects.map((project, idx) => (
              <div key={idx} className="group glass-card rounded-2xl overflow-hidden border border-white/5 flex flex-col transition-all duration-300 hover:-translate-y-2">
                <div className="h-48 bg-slate-900/50 flex items-center justify-center border-b border-white/5 relative">
                  <ProjectIcon title={project.title} />
                  <span className="absolute top-4 right-4 px-3 py-1 bg-black/50 rounded-full text-[10px] font-bold uppercase text-white">
                    {project.category}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start gap-2 mb-2">
                    <CategoryIcon category={project.category} className="mt-1 text-blue-400/80 group-hover:text-blue-400 flex-shrink-0" />
                    <h3 className="text-xl font-bold group-hover:text-blue-400 font-mono transition-colors">{project.title}</h3>
                  </div>
                  <p className="text-sm text-slate-400 mb-6 leading-relaxed flex-1 line-clamp-3">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.map((tech, tIdx) => (
                      <span key={tIdx} className="text-[10px] font-bold text-blue-400 uppercase">#{tech}</span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-white/5">
                    <button onClick={() => setSelectedProject(project)} className="text-sm font-bold text-white hover:text-blue-400 flex items-center gap-2">
                      Deep Dive <ChevronRight size={16} />
                    </button>
                    <button onClick={() => handleShare(project)} className="p-2 text-slate-400 hover:text-blue-400" aria-label="Share project"><Share2 size={16} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="glass-card w-full max-w-2xl rounded-3xl p-8 relative overflow-hidden animate-in zoom-in duration-300">
            <button onClick={() => setSelectedProject(null)} className="absolute top-6 right-6 p-2 bg-slate-800/50 rounded-full hover:bg-slate-700 transition-colors" aria-label="Close modal"><X size={20} /></button>
            <div className="flex items-center gap-3 mb-4">
              <CategoryIcon category={selectedProject.category} className="text-blue-400" />
              <h2 className="text-3xl font-extrabold font-mono">{selectedProject.title}</h2>
            </div>
            <div className="flex flex-wrap gap-2 mb-6">
              {selectedProject.techStack.map((tech, i) => (
                <span key={i} className="px-3 py-1 bg-blue-500/10 rounded text-[10px] font-bold text-blue-400 border border-blue-500/20">{tech}</span>
              ))}
            </div>
            <div className="bg-slate-900/50 p-6 rounded-2xl border border-white/5 max-h-[400px] overflow-y-auto whitespace-pre-wrap text-slate-300 text-sm leading-relaxed scrollbar-thin scrollbar-thumb-slate-700">
              <div className="prose prose-invert max-w-none">
                {selectedProject.technicalDetails?.split('\n').map((line, i) => {
                  if (line.startsWith('###')) {
                    return <h3 key={i} className="text-blue-400 font-bold mt-4 mb-2">{line.replace('### ', '')}</h3>;
                  }
                  if (line.startsWith('- **')) {
                    const [label, content] = line.replace('- **', '').split('**: ');
                    return <p key={i} className="mb-2"><span className="text-blue-300 font-semibold">{label}:</span> {content}</p>;
                  }
                  return <p key={i} className="mb-2">{line}</p>;
                })}
              </div>
            </div>
            {selectedProject.link && (
              <a href={selectedProject.link} target="_blank" rel="noreferrer" className="block mt-6 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-center transition-all uppercase tracking-widest text-xs">
                Launch Live App
              </a>
            )}
          </div>
        </div>
      )}

      <section id="education" className="py-20 px-4 bg-slate-950">
        <div className="max-w-4xl mx-auto relative">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold uppercase tracking-[0.2em] text-slate-500">Academic <span className="text-blue-400 font-mono">Flow</span></h2>
            <p className="text-slate-500 text-xs mt-2 uppercase tracking-widest">A chronological view of my learning path</p>
          </div>
          
          <div className="relative">
            {/* Main Connecting Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-blue-600/50 via-purple-600/50 to-blue-600/5 shadow-[0_0_15px_rgba(59,130,246,0.3)] hidden md:block"></div>
            
            <div className="space-y-12">
              {education.map((edu, idx) => (
                <div key={idx} className={`relative flex items-center justify-between md:flex-row flex-col gap-8 group animate-in slide-in-from-bottom-10 duration-700`} style={{ animationDelay: `${idx * 200}ms` }}>
                  
                  {/* Flow Node Icon */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 top-1/2 w-12 h-12 bg-slate-900 border-2 border-blue-500/50 rounded-2xl flex items-center justify-center z-10 shadow-[0_0_20px_rgba(59,130,246,0.2)] group-hover:scale-110 group-hover:border-blue-400 transition-all hidden md:flex">
                    <GraduationCap className="text-blue-400 w-6 h-6" />
                  </div>

                  <div className={`w-full md:w-[45%] ${idx % 2 === 0 ? 'md:text-right' : 'md:order-last md:text-left'} text-center`}>
                    <div className="glass-card p-6 rounded-3xl border border-white/5 hover:border-blue-500/30 transition-all hover:bg-slate-900/50 shadow-xl group">
                      <div className={`flex flex-col ${idx % 2 === 0 ? 'md:items-end' : 'md:items-start'} items-center mb-4`}>
                        <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest bg-blue-500/10 px-3 py-1 rounded-full mb-2">{edu.duration}</span>
                        <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors">{edu.degree}</h3>
                        <p className="text-sm text-slate-400 font-medium">{edu.institution}</p>
                      </div>
                      <div className={`flex items-center gap-2 text-xs font-bold text-blue-300 uppercase tracking-widest bg-blue-500/5 w-fit px-3 py-1.5 rounded-full border border-blue-500/10 ${idx % 2 === 0 ? 'md:ml-auto' : 'md:mr-auto'} mx-auto`}>
                        <Award size={14} />
                        <span>{edu.grade}</span>
                      </div>
                    </div>
                  </div>

                  {/* Spacer for other side in flex grid */}
                  <div className="hidden md:block md:w-[45%]"></div>
                </div>
              ))}
            </div>

            {/* Termination Arrow */}
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-blue-500/20 hidden md:block">
              <ArrowDown size={32} className="animate-bounce" />
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="py-20 bg-slate-900/50 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold mb-4 uppercase tracking-[0.2em] text-slate-500">Technical <span className="text-blue-400 font-mono">Stack</span></h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skillGroups.map((group, idx) => (
              <div key={idx} className="glass-card p-8 rounded-2xl border border-white/5 hover:border-blue-500/50 group transition-all">
                <div className="flex items-center gap-3 mb-6">
                  <SkillCategoryIcon category={group.category} />
                  <h3 className="text-lg font-bold text-slate-100 uppercase tracking-widest text-xs">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill, sIdx) => (
                    <span key={sIdx} className="px-3 py-1.5 bg-slate-800/50 rounded-lg text-xs font-semibold text-slate-400 border border-white/5 group-hover:text-blue-300 transition-colors">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto glass-card rounded-[40px] p-8 md:p-16 border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 text-blue-500/10"><Send size={120} /></div>
          <h2 className="text-4xl font-extrabold mb-12 text-center">Get in <span className="gradient-text">Touch</span>.</h2>
          
          <form className="space-y-6 relative z-10" onSubmit={handleFormSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <input 
                name="name" 
                required 
                className="bg-slate-950/50 border border-white/10 rounded-2xl px-6 py-4 focus:border-blue-500 outline-none text-sm transition-all hover:border-white/20" 
                placeholder="Your Name" 
              />
              <input 
                name="email" 
                required 
                type="email" 
                className="bg-slate-950/50 border border-white/10 rounded-2xl px-6 py-4 focus:border-blue-500 outline-none text-sm transition-all hover:border-white/20" 
                placeholder="Your Email" 
              />
            </div>
            <textarea 
              name="message" 
              required 
              className="w-full bg-slate-950/50 border border-white/10 rounded-2xl px-6 py-4 h-40 focus:border-blue-500 outline-none resize-none text-sm transition-all hover:border-white/20" 
              placeholder="Inquire about internships, collaboration, or just say hello..."
            ></textarea>
            <button 
              type="submit" 
              disabled={formState === 'sending'} 
              className="w-full py-5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-xl flex items-center justify-center gap-3 transition-all disabled:opacity-50 active:scale-95"
            >
              {formState === 'sending' ? <Loader2 className="animate-spin" /> : 'Send Message'}
            </button>
            
            <div className="min-h-[60px] flex items-center justify-center">
              {formState === 'sent' && (
                <div className="flex flex-col items-center gap-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="flex items-center gap-2 text-green-400 font-bold">
                    <CheckCircle2 size={20} />
                    <span>Message Sent!</span>
                  </div>
                  <p className="text-slate-400 text-sm text-center">
                    Thanks, <span className="text-white">{senderName}</span>. I'll check my inbox and get back to you!
                  </p>
                </div>
              )}
              
              {formState === 'error' && (
                <div className="flex items-center gap-2 text-red-400 font-bold animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <AlertCircle size={20} />
                  <span>Submission failed. Please try again or email directly.</span>
                </div>
              )}
            </div>
          </form>
        </div>
      </section>

      <footer className="py-12 text-center border-t border-white/5 bg-slate-950/50">
        <p className="text-xs text-slate-600 font-medium uppercase tracking-[0.3em] mono">
          01001010 01100001 01110011 01110111 01100001 01101110 01110100 01101000
        </p>
      </footer>
    </div>
  );
};

export default App;
