import { motion } from "framer-motion";
import { Bot, BrainCircuit, Camera, CheckCircle2, ScanFace, ShieldCheck, Sparkles, Workflow } from "lucide-react";

const highlights = [
  {
    title: "Face Verification Flow",
    description:
      "Built an HRMS verification journey that compares live face input with employee records to make attendance and identity checks feel seamless.",
    icon: ScanFace,
  },
  {
    title: "AI-Assisted Delivery",
    description:
      "Used Replit AI to accelerate prototyping, refine logic faster, and iterate on the experience while keeping the product goal sharp.",
    icon: Bot,
  },
  {
    title: "Trust & Accuracy",
    description:
      "Focused on clear status states, verification feedback, and secure handling cues so users always understand what the system is doing.",
    icon: ShieldCheck,
  },
];

const workflow = [
  {
    step: "01",
    title: "Capture",
    text: "A guided camera flow collects the face image with a cleaner, employee-friendly interaction.",
    icon: Camera,
  },
  {
    step: "02",
    title: "Analyze",
    text: "Verification logic checks identity confidence and handles edge states like mismatch, retry, or confirmation.",
    icon: BrainCircuit,
  },
  {
    step: "03",
    title: "Confirm",
    text: "The app returns clear success states for HR workflows so verification feels fast, visible, and dependable.",
    icon: CheckCircle2,
  },
];

const stats = [
  { label: "Project Type", value: "HRMS + AI" },
  { label: "Built With", value: "Replit AI" },
  { label: "Core Focus", value: "Face Verification" },
];

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.65 },
};

const AIProject = () => {
  return (
    <section
      id="ai-project"
      className="relative overflow-hidden bg-black px-6 py-24 text-white"
    >
      <motion.div
        className="absolute left-10 top-16 h-64 w-64 rounded-full bg-purple-500/12 blur-3xl"
        animate={{ scale: [1, 1.18, 1], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-0 top-32 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl"
        animate={{ scale: [1.1, 0.95, 1.1], opacity: [0.22, 0.4, 0.22] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          {...fadeUp}
          className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-2 text-sm text-purple-200">
              <Sparkles size={16} />
              Featured AI Project
            </div>

            <h2 className="text-4xl font-bold leading-tight md:text-5xl">
              HRMS Face Verification Application
            </h2>

            <p className="mt-5 text-lg leading-8 text-gray-400">
              A more intelligent HR workflow experience built with Replit AI,
              centered on face verification for faster identity checks,
              smoother attendance flow, and a more trustworthy employee-facing
              interaction.
            </p>
          </div>

          <motion.div
            whileHover={{ y: -6, scale: 1.01 }}
            className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6 backdrop-blur-xl shadow-[0_20px_70px_rgba(91,33,182,0.22)]"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-2xl bg-purple-500/15 p-3 text-purple-200">
                <Workflow size={22} />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-gray-500">
                  Built to feel
                </p>
                <p className="text-lg font-semibold text-white">
                  Fast, smart, and interactive
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="min-w-0 rounded-2xl border border-white/10 bg-black/30 px-4 py-4"
                >
                  <p className="text-xs uppercase tracking-[0.22em] text-gray-500">
                    {stat.label}
                  </p>
                  <p className="mt-2 break-words text-base font-medium leading-snug text-white">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            {...fadeUp}
            className="rounded-[32px] border border-white/10 bg-gradient-to-br from-[#171022] via-[#0d0d12] to-[#0b1220] p-8 shadow-[0_20px_80px_rgba(139,92,246,0.18)]"
          >
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-gray-500">
                  Product Story
                </p>
                <h3 className="mt-2 text-2xl font-semibold">
                  Why this project stands out
                </h3>
              </div>
              <motion.div
                animate={{ rotate: [0, 8, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="rounded-2xl border border-purple-400/20 bg-purple-500/10 p-3 text-purple-200"
              >
                <Bot size={22} />
              </motion.div>
            </div>

            <div className="grid gap-4">
              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -22 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: index * 0.12 }}
                    whileHover={{ x: 8, borderColor: "rgba(168, 85, 247, 0.55)" }}
                    className="group rounded-3xl border border-white/10 bg-white/[0.03] p-5 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="rounded-2xl bg-white/5 p-3 text-purple-200 transition group-hover:bg-purple-500/15">
                        <Icon size={22} />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-white">
                          {item.title}
                        </h4>
                        <p className="mt-2 leading-7 text-gray-400">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            {...fadeUp}
            className="space-y-5 rounded-[32px] border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl"
          >
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-gray-500">
                Verification Flow
              </p>
              <h3 className="mt-2 text-2xl font-semibold">
                Interactive project walkthrough
              </h3>
            </div>

            {workflow.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  whileHover={{ scale: 1.02, y: -4 }}
                  className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-white/5 to-transparent p-5"
                >
                  <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-purple-400 via-fuchsia-400 to-cyan-400" />
                  <div className="flex items-start gap-4 pl-3">
                    <div className="rounded-2xl bg-purple-500/12 p-3 text-purple-200">
                      <Icon size={22} />
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs uppercase tracking-[0.3em] text-purple-300">
                          {item.step}
                        </span>
                        <h4 className="text-lg font-semibold">{item.title}</h4>
                      </div>
                      <p className="mt-2 leading-7 text-gray-400">{item.text}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AIProject;
