'use client';

import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Icosahedron, MeshDistortMaterial, Stars, Torus, Trail } from '@react-three/drei';
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  BadgeCheck,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Globe2,
  GraduationCap,
  Layers3,
  Mail,
  MapPin,
  Phone,
  Rocket,
  Send,
  ShieldCheck,
  Sparkles,
  Terminal,
  Trophy,
  Zap,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const roles = ['Full Stack Developer', 'AI Application Builder', 'React Developer', 'Problem Solver'];

const skillGroups = [
  { title: 'Languages', icon: Code2, skills: ['Python', 'Java', 'JavaScript'] },
  { title: 'Frontend', icon: Layers3, skills: ['React.js', 'HTML5', 'CSS3', 'Responsive Design'] },
  { title: 'Backend', icon: Cpu, skills: ['Node.js', 'Express.js', 'REST APIs'] },
  { title: 'Database', icon: Database, skills: ['MongoDB', 'MySQL'] },
  { title: 'Tools', icon: Terminal, skills: ['Git', 'GitHub', 'VS Code'] },
  { title: 'Concepts', icon: BrainCircuit, skills: ['OOP', 'API Integration', 'Web App Architecture', 'Version Control'] },
];

const projects = [
  {
    name: 'AI Personal Finance Tracker',
    tech: 'React.js, Node.js, Express.js, MongoDB, AI APIs',
    github: 'https://github.com/Uttam-Mishra/AI-Personal-Finance-Tracker',
    features: [
      'AI-generated financial insights',
      'Dynamic dashboard UI',
      'Real-time visualizations',
      'Secure authentication',
      'Smart spending recommendations',
    ],
    accent: 'from-cyan-300 via-sky-400 to-violet-500',
  },
  {
    name: 'AI Interview Copilot',
    tech: 'React.js, Node.js, Express.js, AI APIs',
    github: 'https://github.com/Uttam-Mishra/Ai-Interview-Copilot',
    features: [
      'Real-time interview preparation',
      'AI-generated questions',
      'Performance feedback',
      'Interactive UI',
      'Live session handling',
    ],
    accent: 'from-violet-300 via-fuchsia-400 to-cyan-300',
  },
];

const achievements = [
  { label: '3rd Place', detail: 'Technex 2025, IIT BHU', icon: Trophy },
  { label: 'Top 4', detail: 'HackIndia 2026', icon: BadgeCheck },
];

const journey = [
  ['Started Coding', 'Built the foundation with programming fundamentals and disciplined problem solving.'],
  ['Learned Full Stack', 'Connected polished React interfaces with APIs, databases, and practical backend systems.'],
  ['Built AI Projects', 'Started designing applications that use AI APIs to create useful user-facing intelligence.'],
  ['Hackathons', 'Competed, shipped under pressure, and earned recognition at Technex and HackIndia.'],
  ['Future Goals', 'Building AI-powered products with stronger architecture, speed, and world-class user experience.'],
];

function SpaceScene() {
  const group = useRef();
  const comet = useRef();
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointer = (event) => {
      pointer.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointer);
    return () => window.removeEventListener('pointermove', handlePointer);
  }, []);

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();
    group.current.rotation.y = elapsed * 0.06 + pointer.current.x * 0.16;
    group.current.rotation.x = pointer.current.y * 0.08;
    comet.current.position.x = Math.sin(elapsed * 0.75) * 3.8;
    comet.current.position.y = Math.cos(elapsed * 0.55) * 1.6;
    comet.current.position.z = -1.2 + Math.sin(elapsed * 0.35) * 1.2;
  });

  return (
    <group ref={group}>
      <Stars radius={110} depth={60} count={3400} factor={4.5} saturation={0} fade speed={0.7} />
      <ambientLight intensity={0.25} />
      <pointLight position={[4, 3, 4]} color="#1de7ff" intensity={7.5} distance={14} />
      <pointLight position={[-4, -2, -2]} color="#9b5cff" intensity={6} distance={12} />
      <Trail width={0.8} color="#1de7ff" length={6} decay={1.4} attenuation={(width) => width}>
        <mesh ref={comet}>
          <sphereGeometry args={[0.06, 24, 24]} />
          <meshStandardMaterial color="#ffffff" emissive="#1de7ff" emissiveIntensity={2.2} />
        </mesh>
      </Trail>
      <Float speed={1.65} rotationIntensity={1.2} floatIntensity={1.7}>
        <Icosahedron args={[1.55, 5]} position={[-2.7, 0.15, -1.6]}>
          <MeshDistortMaterial
            color="#121936"
            emissive="#1de7ff"
            emissiveIntensity={0.2}
            metalness={0.85}
            roughness={0.18}
            distort={0.32}
            speed={1.7}
          />
        </Icosahedron>
      </Float>
      <Float speed={2.1} rotationIntensity={1.45} floatIntensity={1.1}>
        <Torus args={[1.32, 0.035, 20, 160]} position={[2.7, 0.95, -2.4]} rotation={[1.1, 0.15, 0.45]}>
          <meshStandardMaterial color="#9b5cff" emissive="#9b5cff" emissiveIntensity={1.55} />
        </Torus>
      </Float>
      {Array.from({ length: 24 }).map((_, index) => {
        const angle = (index / 24) * Math.PI * 2;
        return (
          <Float key={index} speed={1 + index * 0.035} floatIntensity={0.9}>
            <mesh position={[Math.cos(angle) * 5.5, Math.sin(angle * 1.7) * 1.8, Math.sin(angle) * 4.2 - 4]}>
              <octahedronGeometry args={[0.07 + (index % 4) * 0.023, 0]} />
              <meshStandardMaterial
                color={index % 2 ? '#1de7ff' : '#ff3df2'}
                emissive={index % 2 ? '#1de7ff' : '#ff3df2'}
                emissiveIntensity={1.15}
              />
            </mesh>
          </Float>
        );
      })}
    </group>
  );
}

function SceneCanvas() {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 6], fov: 48 }} dpr={[1, 1.6]} gl={{ antialias: true, powerPreference: 'high-performance' }}>
        <Suspense fallback={null}>
          <SpaceScene />
        </Suspense>
      </Canvas>
    </div>
  );
}

function CursorAndProgress() {
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 360, damping: 34 });
  const springY = useSpring(y, { stiffness: 360, damping: 34 });
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const move = (event) => {
      setVisible(true);
      x.set(event.clientX - 16);
      y.set(event.clientY - 16);
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, [x, y]);

  return (
    <>
      <motion.div className="fixed left-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-cyan to-magenta" style={{ scaleX }} />
      <AnimatePresence>
        {visible && (
          <motion.div
            className="pointer-events-none fixed z-50 hidden h-8 w-8 rounded-full border border-cyan/70 mix-blend-screen md:block"
            style={{ x: springX, y: springY }}
            initial={{ opacity: 0, scale: 0.65 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>
    </>
  );
}

function TypingRoles() {
  const [role, setRole] = useState(0);
  const [slice, setSlice] = useState(0);

  useEffect(() => {
    const current = roles[role];
    const finished = slice === current.length;
    const id = window.setTimeout(() => {
      if (finished) {
        setSlice(0);
        setRole((role + 1) % roles.length);
      } else {
        setSlice(slice + 1);
      }
    }, finished ? 1150 : 58);
    return () => window.clearTimeout(id);
  }, [role, slice]);

  return (
    <span className="text-cyan">
      {roles[role].slice(0, slice)}
      <span className="typing-caret">|</span>
    </span>
  );
}

function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 34, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-90px' }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function TiltCard({ children, className = '' }) {
  const ref = useRef();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useTransform(my, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(mx, [-0.5, 0.5], [-10, 10]);

  const onMove = (event) => {
    const box = ref.current.getBoundingClientRect();
    mx.set((event.clientX - box.left) / box.width - 0.5);
    my.set((event.clientY - box.top) / box.height - 0.5);
  };

  return (
    <motion.div
      ref={ref}
      className={`glass-card ${className}`}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onPointerMove={onMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 230, damping: 22 }}
    >
      {children}
    </motion.div>
  );
}

function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = window.setTimeout(() => setLoading(false), 1050);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[80] grid place-items-center bg-void"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="loader-core">
            <Sparkles className="text-cyan" size={28} />
            <span>Initializing Portfolio</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-5 pb-20 pt-28 sm:px-8">
      <div className="pointer-light" />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.045] px-4 py-2 text-sm font-semibold text-white/72 backdrop-blur-xl">
            <Zap size={16} className="text-cyan" />
            B.E. CSE 2028 | Currently 2nd Year
          </div>
          <h1 className="mt-7 max-w-5xl text-5xl font-black leading-[0.95] text-white sm:text-7xl lg:text-8xl">
            Hi, I&apos;m Uttam Kumar Mishra
          </h1>
          <p className="mt-6 text-2xl font-bold text-white/86 sm:text-3xl">
            <TypingRoles />
          </p>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/66 sm:text-xl">
            Building AI-powered modern web experiences.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a className="glow-button group" href="#projects">
              View Projects <ArrowUpRight size={19} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <a className="ghost-button" href="#contact">
              Contact Me <Mail size={18} />
            </a>
          </div>
          <div className="mt-8 flex gap-3">
            <a className="social-icon" href="https://github.com/Uttam-Mishra" aria-label="GitHub">
              <Code2 size={20} />
            </a>
            <a className="social-icon" href="https://www.linkedin.com" aria-label="LinkedIn">
              <Globe2 size={20} />
            </a>
            <a className="social-icon" href="mailto:Uttamkumarmishra909@gmail.com" aria-label="Email">
              <Mail size={20} />
            </a>
          </div>
        </Reveal>
        <Reveal className="relative min-h-[430px]">
          <div className="hud-panel absolute left-1/2 top-1/2 w-full max-w-md -translate-x-1/2 -translate-y-1/2 p-6">
            <div className="mb-6 flex items-center justify-between">
              <span className="text-sm font-bold uppercase tracking-[0.28em] text-cyan/82">Recruiter Signal</span>
              <span className="h-2.5 w-2.5 rounded-full bg-cyan shadow-[0_0_18px_#1de7ff]" />
            </div>
            {[
              ['Full stack readiness', 94],
              ['AI application focus', 92],
              ['Hackathon execution', 96],
              ['Modern UI polish', 95],
            ].map(([label, value], index) => (
              <div key={label} className="mb-5 last:mb-0">
                <div className="mb-2 flex justify-between text-sm text-white/70">
                  <span>{label}</span>
                  <span>{value}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/8">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-cyan via-violet to-magenta"
                    initial={{ width: 0 }}
                    animate={{ width: `${value}%` }}
                    transition={{ delay: 0.45 + index * 0.14, duration: 1.15 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="relative px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="section-kicker">About</p>
          <h2 className="section-title">A modern developer building with AI from the start.</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal className="glass-card p-7 sm:p-9">
            <p className="text-xl leading-9 text-white/74">
              Motivated CSE student passionate about full stack development and AI-powered applications.
              I study at Chitkara University, pursuing B.E. Computer Science from 2024-2028, and I am
              currently in 2nd Year.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                [GraduationCap, 'Chitkara University'],
                [MapPin, 'B.E. Computer Science'],
                [ShieldCheck, '2024-2028'],
              ].map(([Icon, label]) => (
                <div key={label} className="mini-chip">
                  <Icon size={18} />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </Reveal>
          <div className="grid gap-5">
            {[
              ['2+', 'AI Projects'],
              ['Top 4', 'HackIndia 2026'],
              ['3rd Place', 'Technex IIT BHU'],
            ].map(([value, label], index) => (
              <Reveal key={label} className="metric-card" delay={index * 0.06}>
                <strong>{value}</strong>
                <span>{label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="section-kicker">Skills</p>
          <h2 className="section-title">A focused stack for AI-powered web products.</h2>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map(({ title, icon: Icon, skills }, index) => (
            <Reveal key={title} delay={index * 0.04}>
              <TiltCard className="skill-card">
                <div className="flex items-center justify-between gap-4">
                  <div className="skill-icon">
                    <Icon size={24} />
                  </div>
                  <div className="progress-ring">{88 + (index % 4) * 3}%</div>
                </div>
                <h3 className="mt-6 text-2xl font-black text-white">{title}</h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span key={skill} className="tech-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="relative px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="section-kicker">Projects</p>
          <h2 className="section-title">AI projects presented like serious products.</h2>
        </Reveal>
        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.name} delay={index * 0.08}>
              <TiltCard className="project-card">
                <div className={`preview bg-gradient-to-br ${project.accent}`}>
                  <div className="preview-grid" />
                  <div className="mock-window">
                    <div className="mock-bar" />
                    <div className="mock-lines">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                  <Rocket className="relative z-10 text-white" size={42} />
                </div>
                <p className="mt-7 text-sm font-bold uppercase tracking-[0.24em] text-cyan/72">{project.tech}</p>
                <h3 className="mt-3 text-3xl font-black text-white sm:text-4xl">{project.name}</h3>
                <div className="mt-6 grid gap-3">
                  {project.features.map((feature) => (
                    <div key={feature} className="feature-row">
                      <Sparkles size={16} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                <a className="mt-8 inline-flex items-center gap-2 text-sm font-black text-white transition hover:text-cyan" href={project.github}>
                  GitHub Repository <Code2 size={18} /> <ArrowUpRight size={16} />
                </a>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section id="achievements" className="relative px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="section-kicker">Achievements</p>
          <h2 className="section-title">Proof of shipping under pressure.</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {achievements.map(({ label, detail, icon: Icon }, index) => (
            <Reveal key={detail} delay={index * 0.08} className="achievement-card">
              <Icon size={34} />
              <div>
                <strong>{label}</strong>
                <span>{detail}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section id="journey" className="relative px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="section-kicker">Journey</p>
          <h2 className="section-title">A scroll path from fundamentals to AI products.</h2>
        </Reveal>
        <div className="timeline mt-14">
          {journey.map(([title, copy], index) => (
            <Reveal key={title} className="timeline-item" delay={index * 0.04}>
              <span className="timeline-dot" />
              <div className="glass-card p-6">
                <strong className="text-2xl text-cyan">{title}</strong>
                <p className="mt-3 leading-7 text-white/68">{copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative px-5 py-24 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <p className="section-kicker">Contact</p>
          <h2 className="section-title">Send a signal. Build the next thing.</h2>
          <div className="mt-8 grid gap-3">
            <a className="contact-line" href="mailto:Uttamkumarmishra909@gmail.com">
              <Mail size={19} /> Uttamkumarmishra909@gmail.com
            </a>
            <a className="contact-line" href="tel:+919736607469">
              <Phone size={19} /> +91 9736607469
            </a>
            <a className="contact-line" href="https://github.com/Uttam-Mishra">
              <Code2 size={19} /> github.com/Uttam-Mishra
            </a>
          </div>
        </Reveal>
        <Reveal>
          <form className="holo-form" onSubmit={(event) => event.preventDefault()}>
            <input aria-label="Name" placeholder="Name" />
            <input aria-label="Email" placeholder="Email" type="email" />
            <textarea aria-label="Message" placeholder="Project idea" rows="5" />
            <button className="glow-button w-full justify-center">
              Send Transmission <Send size={18} />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

export default function PortfolioExperience() {
  useEffect(() => {
    gsap.utils.toArray('.glass-card, .metric-card, .achievement-card, .skill-card').forEach((element) => {
      gsap.fromTo(
        element,
        { filter: 'brightness(0.75)', y: 24 },
        {
          filter: 'brightness(1)',
          y: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            end: 'top 54%',
            scrub: 0.85,
          },
        }
      );
    });
    return () => ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  }, []);

  return (
    <>
      <Loader />
      <SceneCanvas />
      <CursorAndProgress />
      <main className="relative z-10">
        <nav className="fixed left-1/2 top-4 z-40 hidden -translate-x-1/2 rounded-full border border-white/10 bg-black/25 px-5 py-3 text-sm font-semibold text-white/70 backdrop-blur-xl md:flex">
          {['about', 'skills', 'projects', 'achievements', 'journey', 'contact'].map((item) => (
            <a key={item} href={`#${item}`} className="px-4 capitalize transition hover:text-cyan">
              {item}
            </a>
          ))}
        </nav>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Journey />
        <Contact />
      </main>
    </>
  );
}
