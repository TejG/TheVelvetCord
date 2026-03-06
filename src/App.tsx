/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronRight, Send, Instagram, Linkedin, Twitter, ArrowRight } from 'lucide-react';
import Loader from './components/Loader';

// --- Components ---

const VelvetBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    resize();

    const draw = () => {
      time += 0.003;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Deep velvet background
      const bgGradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      bgGradient.addColorStop(0, '#050505');
      bgGradient.addColorStop(0.5, '#0a0a0a');
      bgGradient.addColorStop(1, '#020202');
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Silky folds
      ctx.lineWidth = 1.5;
      
      for (let i = 0; i < 20; i++) {
        ctx.beginPath();
        const offset = (canvas.height / 20) * i;
        const xAmplitude = 80 + Math.sin(time + i) * 40;
        const yAmplitude = 40 + Math.cos(time * 0.4 + i) * 20;

        // Dynamic color for "silk" sheen - Brightened
        const alpha = 0.08 + Math.sin(time + i) * 0.04;
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;

        for (let x = -100; x <= canvas.width + 100; x += 30) {
          const dx = x - mouse.current.x;
          const dy = (offset + Math.sin(x * 0.001 + time + i) * xAmplitude) - mouse.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const force = Math.max(0, (600 - dist) / 600);
          
          const y = offset + Math.sin(x * 0.0015 + time + i * 0.5) * xAmplitude + (force * 80);
          
          if (x === -100) ctx.moveTo(x, y);
          else {
            const cp1x = x - 15;
            const cp1y = y;
            ctx.quadraticCurveTo(cp1x, cp1y, x, y);
          }
        }
        ctx.stroke();
      }

      // Vignette
      const vignette = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, canvas.width
      );
      vignette.addColorStop(0, 'transparent');
      vignette.addColorStop(1, 'rgba(0,0,0,0.8)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 -z-10" />;
};

const Navigation = ({ activeView, setActiveView }: { activeView: string, setActiveView: (v: string) => void }) => {
  return (
    <nav className="fixed top-6 right-6 md:top-8 md:right-8 z-50">
      <div className="relative group">
        {/* Desktop Glow Effect */}
        <div className="hidden md:block absolute -inset-1 bg-gradient-to-r from-premium-green/10 via-wine/20 to-premium-green/10 rounded-full blur-xl opacity-40 group-hover:opacity-80 transition-opacity duration-700" />
        
        <div className="relative flex items-center gap-4 md:gap-8 bg-black/80 md:bg-[#0a0a0a]/60 backdrop-blur-2xl md:backdrop-blur-xl border border-white/20 md:border-white/10 rounded-full px-6 md:px-8 py-3 md:py-3 shadow-2xl md:shadow-lg">
          <motion.button
            whileHover={{ scale: 1.02, letterSpacing: '0.2em' }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveView('work')}
            className={`font-mono text-[10px] md:text-[10px] tracking-[0.3em] md:tracking-[0.2em] transition-all duration-300 uppercase cursor-pointer ${activeView === 'work' ? (window.innerWidth < 768 ? 'text-white' : 'text-premium-green') : 'text-white/50 md:text-white/60 hover:text-white'}`}
          >
            WORK
          </motion.button>
          
          <div className="h-[1px] w-8 md:w-10 bg-white/20 md:bg-white/10" />
          
          <motion.button
            whileHover={{ scale: 1.02, letterSpacing: '0.2em' }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveView(activeView === 'hero' ? 'contact' : 'hero')}
            className="font-mono text-[10px] md:text-[10px] tracking-[0.3em] md:tracking-[0.2em] text-white/50 md:text-white/60 hover:text-white transition-all uppercase cursor-pointer"
          >
            {activeView === 'hero' ? 'CONTACT' : 'CLOSE-X'}
          </motion.button>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <div className="h-screen flex items-center justify-center overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="relative flex flex-col items-center"
      >
        <div className="text-8xl text-white font-cursive mb-8">
          The Velvet Cord
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 1.5 }}
          className="mt-4 flex items-center gap-4 font-serif text-sm tracking-[0.2em] text-gold/60"
        >
          <span>www.thevelvetcord.com</span>
          <span className="h-3 w-[1px] bg-gold/20" />
          <span>@TheVelvetCord</span>
        </motion.div>
      </motion.div>
    </div>
  );
};

const FormCard = ({ 
  question, 
  options, 
  onNext, 
  isLast 
}: { 
  question: string, 
  options?: string[], 
  onNext: (val: string) => void,
  isLast?: boolean
}) => {
  const [input, setInput] = useState('');

  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-12 rounded-3xl w-full shadow-2xl">
      <h3 className="font-serif text-3xl mb-8 text-white/90">{question}</h3>
      {options ? (
        <div className="grid gap-4">
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => onNext(opt)}
              className="text-left px-6 py-4 rounded-xl bg-white/5 hover:bg-wine/40 border border-white/10 hover:border-wine transition-all group flex justify-between items-center"
            >
              <span className="font-serif text-lg">{opt}</span>
              <ChevronRight className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          <input
            autoFocus
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && input && onNext(input)}
            placeholder="Type your answer here..."
            className="bg-transparent border-b border-white/20 py-4 text-2xl font-serif focus:outline-none focus:border-wine transition-colors"
          />
          <button
            disabled={!input}
            onClick={() => onNext(input)}
            className="self-end px-8 py-3 bg-wine hover:bg-wine-dark disabled:opacity-50 rounded-full flex items-center gap-2 transition-all"
          >
            {isLast ? 'Submit' : 'Continue'} <Send size={18} />
          </button>
        </div>
      )}
    </div>
  );
};

const MultiStepForm = ({ type }: { type: 'request' | 'collaborate' }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const requestSteps = [
    { id: 'service', question: 'What service are you looking for?', options: ['Custom Design', 'Premium Consultation', 'Event Styling', 'Other'] },
    { id: 'timeline', question: 'What is your preferred timeline?', options: ['Immediate (1-2 weeks)', 'Standard (1 month)', 'Flexible', 'Long-term'] },
    { id: 'budget', question: 'What is your estimated budget range?', options: ['$5k - $10k', '$10k - $25k', '$25k+', 'To be discussed'] },
    { id: 'details', question: 'Any specific details we should know?', isLast: true }
  ];

  const collaborateSteps = [
    { id: 'role', question: 'How would you like to collaborate?', options: ['Brand Partner', 'Creative Artist', 'Supplier', 'Media/Press'] },
    { id: 'experience', question: 'Tell us about your brand or portfolio.', options: ['Established (5+ years)', 'Emerging (1-3 years)', 'New Venture', 'Individual Creator'] },
    { id: 'vision', question: 'What is your vision for this partnership?', isLast: true }
  ];

  const currentSteps = type === 'request' ? requestSteps : collaborateSteps;

  const handleNext = (val: string) => {
    setAnswers({ ...answers, [currentSteps[step].id]: val });
    if (step < currentSteps.length - 1) {
      setStep(step + 1);
    } else {
      setStep(-1); // Success state
    }
  };

  if (step === -1) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <h2 className="font-serif text-5xl mb-4">Thank You.</h2>
        <p className="font-serif italic text-white/60 text-xl">Our team will reach out to you shortly.</p>
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="w-full max-w-2xl"
        >
          <FormCard
            question={currentSteps[step].question}
            options={currentSteps[step].options}
            onNext={handleNext}
            isLast={currentSteps[step].isLast}
          />
        </motion.div>
      </AnimatePresence>
      <div className="fixed bottom-12 left-1/2 -translate-x-1/2 flex gap-2">
        {currentSteps.map((_, i) => (
          <div 
            key={i} 
            className={`h-1 w-12 rounded-full transition-all duration-500 ${i === step ? 'bg-wine' : 'bg-white/10'}`} 
          />
        ))}
      </div>
    </div>
  );
};

const WorkView = ({ setActiveView }: { setActiveView: (v: string) => void }) => {
  const [selectedEvent, setSelectedEvent] = useState<number | null>(null);

  const events = [
    {
      id: 1,
      title: "THE GILDED GALA",
      location: "PARIS",
      year: "2025",
      journey: "Transforming a 17th-century chateau into a multi-sensory digital forest. We utilized 400sqm of LED mesh and spatial audio to create an environment that breathed with the guests.",
      stats: ["400sqm LED", "Spatial Audio", "3k Guests"],
      steps: [
        {
          title: "IDEATION & SKETCHING",
          description: "Initial charcoal and gold leaf sketches exploring the intersection of baroque architecture and digital organicism.",
          image: "https://picsum.photos/seed/paris-sketch/1200/800?grayscale"
        },
        {
          title: "DIGITAL MOCKUPS",
          description: "High-fidelity 3D renders simulating light refraction through the custom LED mesh panels.",
          image: "https://picsum.photos/seed/paris-mockup/1200/800"
        },
        {
          title: "PLANNING SESSIONS",
          description: "Technical coordination between acoustic engineers and visual artists to synchronize spatial audio with light pulses.",
          image: "https://picsum.photos/seed/paris-plan/1200/800"
        },
        {
          title: "IMPLEMENTATION",
          description: "On-site installation of transparent LED panels, carefully integrated into the chateau's historic stone walls.",
          image: "https://picsum.photos/seed/paris-build/1200/800"
        },
        {
          title: "FINAL OUTPUT",
          description: "The completed environment: a living, breathing digital forest that reacted to the presence of 3,000 guests.",
          image: "https://picsum.photos/seed/paris-final/1200/800"
        }
      ]
    },
    {
      id: 2,
      title: "MIDNIGHT IN MONACO",
      location: "MONTE CARLO",
      year: "2024",
      journey: "A high-stakes product reveal on a custom-built floating stage. The challenge was the 4-meter swells and maintaining a perfect holographic projection during a storm.",
      stats: ["Floating Stage", "Holographic", "Live Stream"],
      steps: [
        {
          title: "CONCEPTUALIZATION",
          description: "Designing a floating structure capable of withstanding Mediterranean swells while maintaining stability for laser projection.",
          image: "https://picsum.photos/seed/monaco-concept/1200/800"
        },
        {
          title: "STRESS TESTING",
          description: "Scale model testing in a wave tank to calibrate the gyroscopic stabilization system.",
          image: "https://picsum.photos/seed/monaco-test/1200/800"
        },
        {
          title: "FINAL EXECUTION",
          description: "The midnight reveal: a 20-meter holographic projection appearing to rise directly from the sea.",
          image: "https://picsum.photos/seed/monaco-final/1200/800"
        }
      ]
    },
    {
      id: 3,
      title: "ALPINE ECHOES",
      location: "ZERMATT",
      year: "2024",
      journey: "An immersive retreat for 50 global leaders. We built a temporary glass structure at 3,000m altitude, featuring real-time data visualization of global climate patterns.",
      stats: ["High Altitude", "Data Viz", "Sustainable"],
      steps: [
        {
          title: "LOGISTICS & PLANNING",
          description: "Helicopter-led transport of glass panels and server racks to the Matterhorn ridge.",
          image: "https://picsum.photos/seed/zermatt-logistics/1200/800"
        },
        {
          title: "DATA INTEGRATION",
          description: "Connecting real-time environmental sensors to a custom generative art engine.",
          image: "https://picsum.photos/seed/zermatt-data/1200/800"
        },
        {
          title: "THE EXPERIENCE",
          description: "A transparent sanctuary where the walls displayed the unseen rhythms of the mountain air.",
          image: "https://picsum.photos/seed/zermatt-final/1200/800"
        }
      ]
    }
  ];

  const currentEvent = events.find(e => e.id === selectedEvent);

  return (
    <div className="min-h-screen pt-32 px-12 pb-24">
      <AnimatePresence mode="wait">
        {selectedEvent === null ? (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid gap-12 max-w-6xl mx-auto"
          >
            <h2 className="font-mono text-xs tracking-[0.5em] text-white/40 mb-8 uppercase">Accomplished Events</h2>
            {events.map((event) => (
              <motion.div
                key={event.id}
                whileHover={{ x: 20 }}
                onClick={() => setSelectedEvent(event.id)}
                className="group cursor-pointer border-b border-white/10 pb-8 flex items-end justify-between"
              >
                <div>
                  <span className="font-mono text-[10px] text-premium-green mb-2 block tracking-widest">{event.location} / {event.year}</span>
                  <h3 className="font-sans text-6xl md:text-8xl tracking-tighter group-hover:text-premium-green transition-colors">{event.title}</h3>
                </div>
                <ArrowRight className="text-white/20 group-hover:text-premium-green transition-colors mb-4" size={48} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="detail"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-6xl mx-auto"
          >
            <button 
              onClick={() => setSelectedEvent(null)}
              className="font-mono text-[10px] tracking-[0.3em] text-white/40 hover:text-white mb-12 flex items-center gap-2"
            >
              <ArrowRight className="rotate-180" size={12} /> BACK TO WORK
            </button>
            
            <div className="space-y-24">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div>
                  <span className="font-mono text-xs text-premium-green tracking-[0.3em] uppercase">{currentEvent?.location} / {currentEvent?.year}</span>
                  <h2 className="font-sans text-7xl md:text-9xl tracking-tighter mt-4">{currentEvent?.title}</h2>
                </div>
                <div className="flex gap-12">
                  {currentEvent?.stats.map(stat => (
                    <div key={stat} className="font-mono text-center">
                      <div className="text-[10px] text-white/40 tracking-widest uppercase mb-1">Metric</div>
                      <div className="text-sm text-premium-green tracking-widest">{stat}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-24 items-start">
                <div className="space-y-8">
                  <h4 className="font-mono text-[10px] tracking-[0.3em] text-white/40 uppercase">The Brief</h4>
                  <p className="font-serif text-3xl leading-relaxed text-white/90 italic">
                    {currentEvent?.journey}
                  </p>
                </div>
                <div className="bg-white/5 border border-white/10 p-8 rounded-2xl">
                  <h4 className="font-mono text-[10px] tracking-[0.3em] text-white/40 mb-6 uppercase">Key Deliverables</h4>
                  <ul className="space-y-4 font-mono text-xs tracking-widest text-white/60">
                    <li>• CUSTOM SPATIAL AUDIO ENGINE</li>
                    <li>• REAL-TIME GENERATIVE VISUALS</li>
                    <li>• BESPOKE HARDWARE INTEGRATION</li>
                    <li>• ON-SITE TECHNICAL DIRECTION</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-32">
                <h4 className="font-mono text-[10px] tracking-[0.5em] text-white/40 text-center uppercase">The Journey: Idea to Implementation</h4>
                
                {currentEvent?.steps.map((step, index) => (
                  <motion.div 
                    key={step.title}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}
                  >
                    <div className="flex-1 space-y-6">
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-premium-green text-xs">0{index + 1}</span>
                        <h5 className="font-mono text-sm tracking-[0.3em] text-white uppercase">{step.title}</h5>
                      </div>
                      <p className="font-serif text-xl text-white/60 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                    <div className="flex-1 w-full aspect-video overflow-hidden rounded-2xl border border-white/10 group relative bg-white/5">
                      <motion.img 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        src={step.image} 
                        alt={step.title} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="pt-24 border-t border-white/10 text-center">
                <p className="font-mono text-[10px] tracking-[0.3em] text-white/40 mb-8 uppercase">Ready to start your journey?</p>
                <button 
                  onClick={() => setActiveView('request')}
                  className="px-12 py-4 bg-white text-black font-mono text-xs tracking-[0.3em] rounded-full hover:bg-premium-green hover:text-white transition-all"
                >
                  START A PROJECT
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ContactView = ({ setActiveView }: { setActiveView: (v: string) => void }) => {
  return (
    <div className="h-screen w-full relative overflow-hidden flex flex-col items-center justify-center px-6 bg-[#050505]">
      {/* Background Atmospheric Effects (Mobile Only) */}
      <div className="md:hidden absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] h-[150vw] border border-white/[0.03] rounded-full" />
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-full h-full bg-premium-green/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-20%] left-1/2 -translate-x-1/2 w-full h-full bg-wine/5 blur-[120px] rounded-full" />
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-4 md:gap-8 mb-12 md:mb-16 z-10"
      >
        <div className="w-1.5 h-1.5 bg-white/40 rotate-45" />
        <h2 className="font-mono text-[10px] md:text-xs tracking-[0.5em] md:tracking-[0.8em] text-white/90 uppercase font-medium">Contact Us</h2>
        <div className="w-1.5 h-1.5 bg-white/40 rotate-45" />
      </motion.div>

      {/* Main Typography - Responsive Layout */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-16 mb-20 md:mb-24 z-10 w-full">
        {/* Mobile Stacked Cities */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="flex md:hidden flex-col items-center gap-0"
        >
          <span className="font-sans text-8xl font-extralight tracking-[0.1em] text-white leading-[0.9]">PAR</span>
          <span className="font-sans text-8xl font-extralight tracking-[0.1em] text-white leading-[0.9]">LDN</span>
          <span className="font-sans text-8xl font-extralight tracking-[0.1em] text-white leading-[0.9]">MIL</span>
        </motion.div>

        {/* Desktop Horizontal Layout */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="hidden md:flex items-center justify-center gap-16"
        >
          <span className="font-mono text-[12vw] tracking-tighter text-white font-light">DFW</span>
          <span className="font-mono text-[6vw] text-white/20">→</span>
          <span className="font-mono text-[12vw] tracking-tighter text-white font-light">DAL</span>
          <span className="font-mono text-[6vw] text-white/20">→</span>
          <span className="font-mono text-[12vw] tracking-tighter text-white font-light">SFO</span>
        </motion.div>
      </div>

      {/* Action Buttons (Desktop Only) */}
      <div className="hidden md:flex gap-8 mb-24 z-10">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setActiveView('request')}
          className="px-8 py-3 border border-white/20 rounded-full font-mono text-[10px] tracking-[0.2em] hover:bg-white hover:text-black transition-all"
        >
          REQUEST
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setActiveView('collaborate')}
          className="px-8 py-3 border border-white/20 rounded-full font-mono text-[10px] tracking-[0.2em] hover:bg-white hover:text-black transition-all"
        >
          COLLABORATE
        </motion.button>
      </div>

      {/* Email */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mb-16 md:mb-0 md:absolute md:bottom-12 md:left-1/2 md:-translate-x-1/2 z-10"
      >
        <a 
          href="mailto:info@thevelvetcord.com" 
          className="font-mono text-[11px] md:text-xs tracking-[0.5em] md:tracking-[0.3em] text-white hover:text-premium-green transition-colors border-b border-white/30 md:border-white/20 pb-3 md:pb-1"
        >
          INFO@THEVELVETCORD.COM
        </a>
      </motion.div>

      {/* Links & Socials (Responsive Positioning) */}
      <div className="flex flex-col items-center gap-8 md:gap-0 md:contents z-10">
        {/* Mobile Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex md:hidden flex-col items-center gap-5 mb-20"
        >
          <button 
            onClick={() => setActiveView('newsletter')}
            className="font-mono text-[10px] tracking-[0.4em] text-white/40 hover:text-white transition-colors uppercase"
          >
            Newsletter Signup
          </button>
          <button 
            onClick={() => setActiveView('privacy')}
            className="font-mono text-[10px] tracking-[0.4em] text-white/40 hover:text-white transition-colors uppercase"
          >
            Privacy Notice
          </button>
        </motion.div>

        {/* Desktop Footer Info */}
        <div className="hidden md:flex absolute bottom-12 left-12 flex-col gap-8">
          <div className="flex gap-6">
            <Instagram className="text-white/40 hover:text-white cursor-pointer transition-colors" size={20} />
            <Linkedin className="text-white/40 hover:text-white cursor-pointer transition-colors" size={20} />
            <Twitter className="text-white/40 hover:text-white cursor-pointer transition-colors" size={20} />
          </div>
          <div className="flex flex-col gap-2 font-mono text-[10px] tracking-widest text-white/40">
            <span onClick={() => setActiveView('privacy')} className="hover:text-white cursor-pointer transition-colors underline underline-offset-4">PRIVACY NOTICE</span>
            <span onClick={() => setActiveView('newsletter')} className="hover:text-white cursor-pointer transition-colors underline underline-offset-4">NEWSLETTER SIGNUP</span>
          </div>
        </div>

        {/* Mobile Social Icons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex md:hidden gap-12"
        >
          <Instagram className="text-white/50 hover:text-white cursor-pointer transition-colors" size={24} />
          <Linkedin className="text-white/50 hover:text-white cursor-pointer transition-colors" size={24} />
          <Twitter className="text-white/50 hover:text-white cursor-pointer transition-colors" size={24} />
        </motion.div>

        {/* Desktop QR Code */}
        <div className="hidden md:flex absolute bottom-12 right-12 flex flex-col items-end gap-4">
          <div className="w-32 h-32 bg-white/5 backdrop-blur-md border border-white/10 p-3 rounded-2xl group hover:border-premium-green/50 transition-colors duration-500">
            <div className="w-full h-full bg-white rounded-xl overflow-hidden p-1">
              <img 
                src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://thevelvetcord.com&color=000000&bgcolor=ffffff" 
                alt="QR Code" 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <span className="font-mono text-[8px] tracking-[0.4em] text-white/20 uppercase group-hover:text-premium-green transition-colors">[ SCAN TO SYNC ]</span>
        </div>
      </div>
    </div>
  );
};

const PrivacyView = () => {
  return (
    <div className="min-h-screen pt-32 px-12 pb-24 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-12"
      >
        <h2 className="font-sans text-7xl md:text-9xl tracking-tighter">PRIVACY NOTICE</h2>
        <div className="font-serif text-lg leading-relaxed text-white/60 space-y-8">
          <p className="italic text-white/80 text-xl">Last Updated: March 2026</p>
          <section className="space-y-4">
            <h3 className="font-mono text-xs tracking-[0.3em] text-premium-green uppercase">01. Information Collection</h3>
            <p>We collect information that you provide directly to us through our request and collaboration forms. This may include your name, email address, and project details. We use this information solely to facilitate our premium services and partnerships.</p>
          </section>
          <section className="space-y-4">
            <h3 className="font-mono text-xs tracking-[0.3em] text-premium-green uppercase">02. Data Usage</h3>
            <p>Your data is handled with the same level of craftsmanship we apply to our events. We do not sell or share your personal information with third parties for marketing purposes. It is used exclusively to craft your bespoke experience with The Velvet Cord.</p>
          </section>
          <section className="space-y-4">
            <h3 className="font-mono text-xs tracking-[0.3em] text-premium-green uppercase">03. Security</h3>
            <p>We implement industry-standard security measures to protect your data. However, as with any digital interaction, we encourage you to be mindful of the information you share online.</p>
          </section>
          <section className="space-y-4">
            <h3 className="font-mono text-xs tracking-[0.3em] text-premium-green uppercase">04. Contact</h3>
            <p>For any inquiries regarding your data, please contact us at info@thevelvetcord.com.</p>
          </section>
        </div>
      </motion.div>
    </div>
  );
};

const NewsletterSignupView = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setTimeout(() => setStatus('success'), 1500);
  };

  return (
    <div className="h-screen flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-xl text-center space-y-12"
      >
        <AnimatePresence mode="wait">
          {status !== 'success' ? (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              <h2 className="font-sans text-6xl md:text-8xl tracking-tighter">JOIN THE INNER CIRCLE</h2>
              <p className="font-serif italic text-white/60 text-xl">Receive exclusive updates on our latest events and collaborations.</p>
              <form onSubmit={handleSubmit} className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="EMAIL ADDRESS"
                  className="w-full bg-transparent border-b border-white/20 py-4 font-mono text-sm tracking-widest focus:outline-none focus:border-premium-green transition-colors uppercase"
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="absolute right-0 bottom-4 text-premium-green hover:text-white transition-colors"
                >
                  {status === 'loading' ? '...' : <ArrowRight size={24} />}
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <h2 className="font-sans text-6xl md:text-8xl tracking-tighter text-premium-green">WELCOME</h2>
              <p className="font-serif italic text-white/60 text-xl">You have been added to our private registry.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default function App() {
  const [activeView, setActiveView] = useState('hero');

  return (
    <div className="relative min-h-screen">
      <VelvetBackground />
      <Navigation activeView={activeView} setActiveView={setActiveView} />
      
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {activeView === 'hero' && (
            <motion.div key="hero" exit={{ opacity: 0, y: -20 }}>
              <Hero />
            </motion.div>
          )}
          {activeView === 'request' && (
            <motion.div key="request" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <MultiStepForm type="request" />
            </motion.div>
          )}
          {activeView === 'collaborate' && (
            <motion.div key="collaborate" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <MultiStepForm type="collaborate" />
            </motion.div>
          )}
          {activeView === 'work' && (
            <motion.div key="work" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <WorkView setActiveView={setActiveView} />
            </motion.div>
          )}
          {activeView === 'contact' && (
            <motion.div key="contact" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ContactView setActiveView={setActiveView} />
            </motion.div>
          )}
          {activeView === 'privacy' && (
            <motion.div key="privacy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <PrivacyView />
            </motion.div>
          )}
          {activeView === 'newsletter' && (
            <motion.div key="newsletter" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <NewsletterSignupView />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="fixed bottom-4 left-8 z-50">
        <div className="font-serif text-xs tracking-widest text-white/20 uppercase">
          © 2026 The Velvet Cord
        </div>
      </footer>
    </div>
  );
}
