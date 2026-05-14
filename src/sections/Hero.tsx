import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Sparkles, Zap } from "lucide-react";
import myImage from "../assets/myImage.png";

const metrics = [
  { label: "Apps Built", value: "5+" },
  { label: "Focus", value: "React Native" },
  { label: "Style", value: "Fast UX" },
];

const floatingCards = [
  {
    title: "Realtime UI",
    subtitle: "Smooth interactions",
    className:
      "left-4 top-24 md:left-10 md:top-28",
    accent:
      "from-cyan-400/30 to-transparent",
    delay: 0.2,
  },
  {
    title: "AI Projects",
    subtitle: "Interactive product thinking",
    className:
      "right-4 top-20 md:right-8 md:top-24",
    accent:
      "from-purple-500/30 to-transparent",
    delay: 0.35,
  },
  {
    title: "Performance",
    subtitle: "Optimized mobile flows",
    className:
      "bottom-36 left-2 md:bottom-32 md:left-24",
    accent:
      "from-fuchsia-400/30 to-transparent",
    delay: 0.5,
  },
];

export default function Hero() {
  const [text, setText] = useState("");
  const fullText = "Hi, I'm Minakshi";

  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      setText(fullText.slice(0, index + 1));
      index += 1;

      if (index === fullText.length) {
        clearInterval(interval);
      }
    }, 80);

    return () => clearInterval(interval);
  }, []);

  const roles = [
    "React Native Developer",
    "Mobile Engineer",
    "Problem Solver",
  ];

  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2200);

    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 text-center"
    >
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
        transition={{ duration: 18, repeat: Infinity, repeatType: "reverse" }}
        style={{
          backgroundImage:
            "radial-gradient(circle at top, rgba(168,85,247,0.18), transparent 28%), radial-gradient(circle at 80% 20%, rgba(34,211,238,0.14), transparent 24%), radial-gradient(circle at 20% 80%, rgba(217,70,239,0.12), transparent 22%)",
          backgroundSize: "140% 140%",
        }}
      />

      <motion.div
        className="absolute left-1/2 top-24 h-72 w-72 -translate-x-[130%] rounded-full bg-purple-500/18 blur-3xl"
        animate={{ y: [0, -24, 0], opacity: [0.35, 0.55, 0.35], scale: [1, 1.1, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-1/2 top-36 h-64 w-64 translate-x-[150%] rounded-full bg-cyan-400/14 blur-3xl"
        animate={{ y: [0, 28, 0], opacity: [0.25, 0.45, 0.25], scale: [1.08, 0.95, 1.08] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {floatingCards.map((card) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: [0, -10, 0] }}
          transition={{
            opacity: { duration: 0.6, delay: card.delay },
            y: { duration: 5.5, delay: card.delay, repeat: Infinity, ease: "easeInOut" },
          }}
          className={`absolute hidden rounded-2xl border border-white/10 bg-white/5 p-4 text-left backdrop-blur-md md:block ${card.className}`}
        >
          <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${card.accent}`} />
          <div className="relative z-10">
            <p className="text-sm font-semibold text-white">{card.title}</p>
            <p className="mt-1 text-xs text-gray-400">{card.subtitle}</p>
          </div>
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 max-w-4xl"
      >
        <motion.div
          className="relative mx-auto mb-8 h-40 w-40 md:h-52 md:w-52"
          initial={{ opacity: 0, scale: 0.88, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <motion.div
            className="absolute -inset-3 rounded-full bg-gradient-to-tr from-purple-500/45 via-cyan-300/20 to-fuchsia-400/45 blur-xl"
            animate={{ rotate: [0, 10, 0], opacity: [0.65, 0.9, 0.65] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="relative h-full w-full overflow-hidden rounded-full border border-white/20 bg-white/10 p-1 shadow-[0_24px_70px_rgba(0,0,0,0.45)] backdrop-blur"
            whileHover={{ scale: 1.03, rotate: 1.2 }}
            transition={{ type: "spring", stiffness: 220, damping: 18 }}
          >
            <img
              src={myImage}
              alt="Minakshi Tiwari"
              className="h-full w-full rounded-full object-cover object-[center_28%]"
            />
          </motion.div>
          <div className="absolute bottom-3 right-1 h-5 w-5 rounded-full border-2 border-black bg-emerald-400 shadow-[0_0_22px_rgba(52,211,153,0.8)] md:bottom-5 md:right-3" />
        </motion.div>

        <motion.div
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-white/5 px-4 py-2 text-sm text-purple-200 shadow-[0_0_30px_rgba(168,85,247,0.12)] backdrop-blur-sm"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15 }}
        >
          <motion.span
            className="h-2 w-2 rounded-full bg-emerald-400"
            animate={{ scale: [1, 1.35, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
          Available for impactful mobile projects
        </motion.div>

        <motion.h1
          className="mb-4 text-5xl font-bold leading-tight md:text-7xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {text}
          {text.length < fullText.length && (
            <span className="ml-1 animate-pulse text-purple-300">|</span>
          )}
        </motion.h1>

        <AnimatePresence mode="wait">
          <motion.div
            key={roles[roleIndex]}
            className="mb-6 flex items-center justify-center gap-3"
            initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
            transition={{ duration: 0.45 }}
          >
            <Sparkles size={18} className="text-purple-300" />
            <p className="text-xl text-gray-300 md:text-2xl">{roles[roleIndex]}</p>
          </motion.div>
        </AnimatePresence>

        <motion.p
          className="mx-auto mb-8 max-w-2xl text-gray-400 md:text-lg"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
        >
          I build scalable mobile applications using React Native, focusing on
          real-time features, performance, and seamless user experience.
        </motion.p>

        <motion.div
          className="mb-10 flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() =>
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 via-fuchsia-500 to-purple-600 px-6 py-3 font-medium text-white shadow-[0_12px_30px_rgba(168,85,247,0.28)] transition"
          >
            View Projects
            <ArrowUpRight size={18} />
          </motion.button>

          <motion.a
            href="/Minakshi_Tiwari_React_Native_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-medium text-white backdrop-blur-sm transition hover:bg-white/10"
          >
            Resume
            <Zap size={16} className="text-purple-300" />
          </motion.a>
        </motion.div>

        <motion.div
          className="mx-auto grid max-w-2xl gap-3 sm:grid-cols-3"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.12,
                delayChildren: 0.75,
              },
            },
          }}
        >
          {metrics.map((metric) => (
            <motion.div
              key={metric.label}
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ y: -4, borderColor: "rgba(168,85,247,0.45)" }}
              className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 backdrop-blur-sm transition-colors"
            >
              <p className="text-xs uppercase tracking-[0.22em] text-gray-500">
                {metric.label}
              </p>
              <p className="mt-2 text-lg font-semibold text-white">{metric.value}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.08 }}
        onClick={() =>
          document
            .getElementById("ai-project")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="absolute bottom-10 z-10 flex cursor-pointer flex-col items-center text-gray-400"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <span className="mb-2 text-xs uppercase tracking-[0.3em] text-gray-500">
          Scroll
        </span>

        <div className="flex h-10 w-6 justify-center rounded-full border border-white/15 bg-white/5 p-1 backdrop-blur-sm">
          <motion.div
            className="h-2 w-2 rounded-full bg-purple-300"
            animate={{ y: [0, 14, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
