import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Icosahedron, MeshDistortMaterial, Stars, Torus } from '@react-three/drei';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Badge,
  Code2,
  Cpu,
  Globe2,
  Mail,
  Rocket,
  Send,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';
import './styles.css';

gsap.registerPlugin(ScrollTrigger);

const skills = ['React', 'Next.js', 'Three.js', 'AI UX', 'Node', 'GSAP', 'TypeScript', 'Cloud'];

const projects = [
  {
    name: 'Nebula OS',
    role: 'AI command center',
    copy: 'Realtime model telemetry, agent orchestration, and cinematic data surfaces.',
    accent: 'from-cyan-300 to-violet-400',
  },
  {
    name: 'Orbit Commerce',
    role: '3D product experience',
    copy: 'Spatial storefront with live previews, motion-led checkout, and adaptive lighting.',
    accent: 'from-violet-300 to-fuchsia-400',
  },
  {
    name: 'Pulse Studio',
    role: 'Creative dev toolkit',
    copy: 'Interactive canvas, automation timelines, and polished collaboration flows.',
    accent: 'from-sky-300 to-cyan-200',
  },
];

const journey = [
  ['2022', 'Launched production apps with React, APIs, and design systems.'],
  ['2023', 'Built immersive interfaces with WebGL, animation systems, and dashboards.'],
  ['2024', 'Focused on AI-native products, realtime data, and premium developer tooling.'],
  ['Now', 'Crafting fast, elegant, cinematic web experiences that feel alive.'],
];

function SpaceRig() {
  const group = useRef();
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event) => {
      mouse.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    group.current.rotation.y = t * 0.08 + mouse.current.x * 0.18;
    group.current.rotation.x = mouse.current.y * 0.08;
  });

  return (
    <group ref={group}>
      <Stars radius={90} depth={48} count={2600} factor={4} saturation={0} fade speed={0.85} />
      <ambientLight intensity={0.28} />
      <pointLight position={[5, 3, 4]} color="#1de7ff" intensity={7} distance={13} />
      <pointLight position={[-4, -2, -3]} color="#9b5cff" intensity={5} distance={11} />
      <Float speed={1.8} rotationIntensity={1.15} floatIntensity={1.8}>
        <Icosahedron args={[1.45, 6]} position={[-2.9, 0.2, -1.5]}>
          <MeshDistortMaterial
            color="#151b3d"
            emissive="#1de7ff"
            emissiveIntensity={0.18}
            roughness={0.18}
            metalness={0.8}
            distort={0.33}
            speed={1.9}
          />
        </Icosahedron>
      </Float>
      <Float speed={2.2} rotationIntensity={1.5} floatIntensity={1.3}>
        <Torus args={[1.2, 0.035, 18, 140]} position={[2.8, 0.8, -2.2]} rotation={[1.1, 0.1, 0.45]}>
          <meshStandardMaterial color="#9b5cff" emissive="#9b5cff" emissiveIntensity={1.4} />
        </Torus>
      </Float>
      {Array.from({ length: 18 }).map((_, index) => {
        const angle = (index / 18) * Math.PI * 2;
        return (
          <Float key={index} speed={1 + index * 0.04} floatIntensity={0.9}>
            <mesh position={[Math.cos(angle) * 5.2, Math.sin(angle * 1.8) * 1.7, Math.sin(angle) * 4 - 4]}>
              <octahedronGeometry args={[0.08 + (index % 4) * 0.025, 0]} />
              <meshStandardMaterial color={index % 2 ? '#1de7ff' : '#ff3df2'} emissive={index % 2 ? '#1de7ff' : '#ff3df2'} emissiveIntensity={1.1} />
            </mesh>
          </Float>
        );
      })}
    </group>
  );
}

function Scene() {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 6], fov: 48 }} dpr={[1, 1.7]}>
        <Suspense fallback={null}>
          <SpaceRig />
        </Suspense>
      </Canvas>
    </div>
  );
}

function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 360, damping: 34 });
  const springY = useSpring(y, { stiffness: 360, damping: 34 });

  useEffect(() => {
    const onMove = (event) => {
      setVisible(true);
      x.set(event.clientX - 16);
      y.set(event.clientY - 16);
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, [x, y]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="pointer-events-none fixed z-50 hidden h-8 w-8 rounded-full border border-cyan/70 mix-blend-screen md:block"
          style={{ x: springX, y: springY }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
        />
      )}
    </AnimatePresence>
  );
}

function TypingSubtitle() {
  const phrases = useMemo(() => ['immersive interfaces', 'AI dashboards', '3D web systems', 'premium product experiences'], []);
  const [phrase, setPhrase] = useState(0);
  const [slice, setSlice] = useState(0);

  useEffect(() => {
    const current = phrases[phrase];
    const done = slice === current.length;
    const delay = done ? 1200 : 62;
    const id = window.setTimeout(() => {
      if (done) {
        setSlice(0);
        setPhrase((phrase + 1) % phrases.length);
      } else {
        setSlice(slice + 1);
      }
    }, delay);
    return () => window.clearTimeout(id);
  }, [phrase, phrases, slice]);

  return (
    <span className="text-cyan">
      {phrases[phrase].slice(0, slice)}
      <span className="typing-caret">|</span>
    </span>
  );
}

function Reveal({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-90px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function TiltCard({ children, className = '' }) {
  const ref = useRef();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useTransform(my, [-0.5, 0.5], [9, -9]);
  const rotateY = useTransform(mx, [-0.5, 0.5], [-12, 12]);

  const onPointerMove = (event) => {
    const box = ref.current.getBoundingClientRect();
    mx.set((event.clientX - box.left) / box.width - 0.5);
    my.set((event.clientY - box.top) / box.height - 0.5);
  };

  return (
    <motion.div
      ref={ref}
      className={`glass-card ${className}`}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 240, damping: 22 }}
    >
      {children}
    </motion.div>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-5 py-24 sm:px-8">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/70 backdrop-blur-xl">
            <Sparkles size={16} className="text-cyan" />
            Full-stack developer portfolio
          </div>
          <h1 className="mt-7 max-w-4xl text-5xl font-black leading-[0.95] tracking-normal text-white sm:text-7xl lg:text-8xl">
            Building luminous digital systems for the future.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/68 sm:text-xl">
            I design and engineer <TypingSubtitle /> with cinematic motion, intelligent workflows,
            and high-performance frontend architecture.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a className="glow-button group" href="#projects">
              Explore Work <ArrowUpRight size={19} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <a className="ghost-button" href="#contact">
              Start a Signal <Mail size={18} />
            </a>
          </div>
        </Reveal>
        <Reveal className="relative min-h-[390px]">
          <div className="hud-panel absolute left-1/2 top-1/2 w-full max-w-md -translate-x-1/2 -translate-y-1/2 p-6">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-sm uppercase tracking-[0.28em] text-cyan/80">System Live</span>
              <span className="h-2.5 w-2.5 rounded-full bg-cyan shadow-[0_0_18px_#1de7ff]" />
            </div>
            <div className="space-y-4">
              {['Interface velocity', 'Immersion index', 'Production readiness'].map((label, index) => (
                <div key={label}>
                  <div className="mb-2 flex justify-between text-sm text-white/70">
                    <span>{label}</span>
                    <span>{92 + index * 2}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/8">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-cyan to-violet"
                      initial={{ width: 0 }}
                      animate={{ width: `${92 + index * 2}%` }}
                      transition={{ delay: 0.5 + index * 0.18, duration: 1.2 }}
                    />
                  </div>
                </div>
              ))}
            </div>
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
          <p className="section-kicker">About Me</p>
          <h2 className="section-title">Calm engineering, cinematic execution.</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal className="glass-card p-7 sm:p-9">
            <p className="text-xl leading-9 text-white/74">
              I build polished web products where interaction design, frontend systems, and
              performance meet. My favorite work feels almost invisible: fast, responsive,
              spatial, and refined enough that users trust it instantly.
            </p>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-3 lg:grid-cols-1">
            {[
              ['40+', 'Interfaces shipped'],
              ['8ms', 'Interaction target'],
              ['3D', 'Spatial web focus'],
            ].map(([value, label]) => (
              <Reveal key={label} className="metric-card">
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
          <h2 className="section-title">A constellation of production tools.</h2>
        </Reveal>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, index) => (
            <motion.div
              key={skill}
              className="skill-orb"
              initial={{ opacity: 0, scale: 0.8, y: 24 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06, duration: 0.55 }}
              whileHover={{ scale: 1.07, y: -8 }}
            >
              <span className="orb-glow" />
              {index % 3 === 0 ? <Code2 /> : index % 3 === 1 ? <Cpu /> : <Terminal />}
              <strong>{skill}</strong>
            </motion.div>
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
          <h2 className="section-title">Interactive builds with a premium pulse.</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <TiltCard key={project.name} className="project-card">
              <div className={`preview bg-gradient-to-br ${project.accent}`}>
                <div className="preview-grid" />
                <Rocket className="relative z-10 text-white" size={44} />
              </div>
              <p className="mt-7 text-sm uppercase tracking-[0.24em] text-cyan/70">{project.role}</p>
              <h3 className="mt-3 text-3xl font-black text-white">{project.name}</h3>
              <p className="mt-4 leading-7 text-white/62">{project.copy}</p>
              <button className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-white">
                View case study <ArrowUpRight size={17} />
              </button>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  return (
    <section id="journey" className="relative px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="section-kicker">Experience</p>
          <h2 className="section-title">A journey through sharper systems.</h2>
        </Reveal>
        <div className="timeline mt-14">
          {journey.map(([year, copy], index) => (
            <Reveal key={year} className="timeline-item">
              <span className="timeline-dot" />
              <div className="glass-card p-6">
                <strong className="text-2xl text-cyan">{year}</strong>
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
          <h2 className="section-title">Transmit the next idea.</h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/66">
            Available for product engineering, immersive frontend builds, and AI interface systems.
          </p>
          <div className="mt-8 flex gap-3">
            {[Globe2, Badge, Mail].map((Icon, index) => (
              <a key={index} className="social-icon" href="mailto:hello@example.com" aria-label="Social link">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </Reveal>
        <Reveal>
          <form className="holo-form" onSubmit={(event) => event.preventDefault()}>
            <input aria-label="Name" placeholder="Name" />
            <input aria-label="Email" placeholder="Email" type="email" />
            <textarea aria-label="Message" placeholder="Project signal" rows="5" />
            <button className="glow-button w-full justify-center">
              Send Transmission <Send size={18} />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function App() {
  useEffect(() => {
    gsap.utils.toArray('.glass-card, .skill-orb, .metric-card').forEach((element) => {
      gsap.fromTo(
        element,
        { filter: 'brightness(0.72)', y: 26 },
        {
          filter: 'brightness(1)',
          y: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            end: 'top 55%',
            scrub: 0.9,
          },
        }
      );
    });
    return () => ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  }, []);

  return (
    <>
      <Scene />
      <CustomCursor />
      <main className="relative z-10">
        <nav className="fixed left-1/2 top-4 z-40 hidden -translate-x-1/2 rounded-full border border-white/10 bg-black/25 px-5 py-3 text-sm text-white/70 backdrop-blur-xl md:flex">
          {['about', 'skills', 'projects', 'journey', 'contact'].map((item) => (
            <a key={item} href={`#${item}`} className="px-4 capitalize transition hover:text-cyan">
              {item}
            </a>
          ))}
        </nav>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Contact />
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
