import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Wind, Play, Pause, Sparkles } from 'lucide-react';

const PHASES = [
  { name: 'Inhale Slowly', duration: 4, scale: 1.28, color: 'from-sky-400 via-cyan-400 to-emerald-400' },
  { name: 'Hold Calmly', duration: 4, scale: 1.28, color: 'from-emerald-400 via-teal-400 to-indigo-400' },
  { name: 'Exhale Gently', duration: 4, scale: 0.86, color: 'from-rose-400 via-pink-400 to-purple-400' },
  { name: 'Rest & Reset', duration: 4, scale: 0.86, color: 'from-indigo-400 via-sky-400 to-rose-400' },
];

export default function ZenBreathingOrb() {
  const [isActive, setIsActive] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(4);
  const [cyclesCompleted, setCyclesCompleted] = useState(0);

  useEffect(() => {
    if (!isActive) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        setPhaseIndex((curr) => {
          const next = (curr + 1) % PHASES.length;
          if (next === 0) setCyclesCompleted((c) => c + 1);
          return next;
        });
        return 4;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive]);

  const currentPhase = PHASES[phaseIndex];

  const handleToggle = () => {
    if (!isActive) {
      setPhaseIndex(0);
      setSecondsLeft(4);
    }
    setIsActive((v) => !v);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="py-14 md:py-20"
    >
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="relative rounded-[32px] glass-panel p-6 sm:p-10 overflow-hidden">
          {/* Ambient background wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-sky-500/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-rose-500/15 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left Copy & Controls */}
            <div className="md:col-span-6 space-y-5 text-center md:text-left">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full glass-pill text-xs font-bold uppercase tracking-wider text-primary">
                <Wind size={13} /> Interactive Wellness Art
              </span>

              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-foreground">
                60-Second Biometric{' '}
                <span className="bg-gradient-to-r from-sky-500 via-emerald-500 to-rose-500 bg-clip-text text-transparent">
                  Breathing Orb
                </span>
              </h2>

              <p className="text-sm text-muted-foreground leading-relaxed">
                Pause for a moment while exploring our health calculators. Follow the expanding glass lotus using the clinical{' '}
                <strong className="text-foreground font-semibold">4-4-4-4 Box Breathing</strong> rhythm to lower cortisol and calm your heart rate.
              </p>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-1">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleToggle}
                  className="glass-shimmer inline-flex items-center gap-2 bg-gradient-to-r from-sky-600 to-emerald-600 hover:from-sky-500 hover:to-emerald-500 text-white font-semibold px-6 py-3 rounded-2xl shadow-lg shadow-sky-500/20 text-sm cursor-pointer"
                >
                  {isActive ? <Pause size={16} /> : <Play size={16} />}
                  {isActive ? 'Pause Breathing Pulse' : 'Start Calming Pulse'}
                </motion.button>

                {cyclesCompleted > 0 && (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl glass-pill text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    <Sparkles size={13} /> {cyclesCompleted} calm {cyclesCompleted === 1 ? 'cycle' : 'cycles'} completed
                  </span>
                )}
              </div>
            </div>

            {/* Right Interactive Morphing Glass Lotus Orb */}
            <div className="md:col-span-6 flex flex-col items-center justify-center py-4">
              <button
                type="button"
                onClick={handleToggle}
                aria-label={isActive ? 'Pause breathing orb' : 'Start breathing orb'}
                className="group relative h-56 w-56 sm:h-64 sm:w-64 flex items-center justify-center cursor-pointer focus:outline-none"
              >
                {/* Concentric Ripple Waves */}
                {[0, 1, 2].map((ring) => (
                  <motion.span
                    key={ring}
                    aria-hidden="true"
                    animate={
                      isActive
                        ? {
                            scale: [0.85, currentPhase.scale + ring * 0.14],
                            opacity: [0.45, 0.08],
                          }
                        : {
                            scale: [0.95 + ring * 0.08, 1.05 + ring * 0.08, 0.95 + ring * 0.08],
                            opacity: [0.22, 0.35, 0.22],
                          }
                    }
                    transition={{
                      duration: isActive ? 4 : 5 + ring,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className={`absolute inset-4 rounded-full border border-sky-400/40 dark:border-sky-300/25`}
                  />
                ))}

                {/* Artistic Rotating Glass Petals */}
                {[0, 45, 90, 135].map((deg) => (
                  <motion.span
                    key={deg}
                    aria-hidden="true"
                    animate={{
                      rotate: isActive ? deg + 180 : deg + 25,
                      scale: isActive ? currentPhase.scale : 1,
                    }}
                    transition={{
                      rotate: { duration: isActive ? 16 : 12, repeat: Infinity, ease: 'linear' },
                      scale: { duration: 3.6, ease: 'easeInOut' },
                    }}
                    className={`absolute h-36 w-36 sm:h-40 sm:w-40 rounded-[38%] bg-gradient-to-tr ${currentPhase.color} opacity-25 blur-[2px] group-hover:opacity-40 transition-opacity`}
                  />
                ))}

                {/* Center Frosted Glass Core */}
                <motion.div
                  animate={{
                    scale: isActive ? currentPhase.scale * 0.88 : 1,
                  }}
                  whileHover={{ scale: isActive ? currentPhase.scale * 0.9 : 1.06 }}
                  transition={{ duration: isActive ? 3.6 : 0.4, ease: 'easeInOut' }}
                  className="relative z-10 h-32 w-32 sm:h-36 sm:w-36 rounded-full glass-panel flex flex-col items-center justify-center text-center shadow-2xl"
                >
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-primary">
                    {isActive ? currentPhase.name : 'Tap to Breathe'}
                  </span>
                  <span className="text-3xl font-black text-foreground mt-1">
                    {isActive ? `${secondsLeft}s` : '4·4·4'}
                  </span>
                  <span className="text-[10px] text-muted-foreground font-medium">
                    {isActive ? 'Follow the glow' : 'Interactive Orb'}
                  </span>
                </motion.div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
