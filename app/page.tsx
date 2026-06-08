"use client";

import { motion } from "framer-motion";
import { ArrowRight, Dices, Swords, Trophy, Users } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="stadium-shell min-h-screen px-5 py-6 sm:px-8">
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-48px)] max-w-7xl flex-col">
        <nav className="flex items-center justify-between">
          <Link className="inline-flex items-center gap-2 font-black text-white" href="/">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-[var(--gold)] text-[#10140f]">
              <Trophy aria-hidden className="h-5 w-5" />
            </span>
            World XI Clash
          </Link>
          <Link
            className="rounded-lg border border-white/14 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
            href="/play/solo"
          >
            Quick draft
          </Link>
        </nav>

        <section className="grid flex-1 items-center gap-8 py-10 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.55 }}
          >
            <p className="inline-flex items-center gap-2 rounded-lg border border-white/14 bg-white/8 px-3 py-2 text-sm font-semibold text-[var(--gold)]">
              <Dices aria-hidden className="h-4 w-4" />
              Roll a country, draft an XI, survive the final
            </p>
            <h1 className="mt-5 max-w-3xl text-5xl font-black leading-[0.95] text-white sm:text-7xl">
              World XI Clash
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">
              A premium original 1v1 football draft game. Build an XI from fictionalized historic-style national
              squads, hide your picks, then let the simulator decide the night.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <HomeAction href="/play/create" icon={<Users aria-hidden className="h-5 w-5" />} label="Create Room" />
              <HomeAction href="/play/join" icon={<ArrowRight aria-hidden className="h-5 w-5" />} label="Join Room" />
              <HomeAction href="/play/solo" icon={<Swords aria-hidden className="h-5 w-5" />} label="Solo Draft" />
            </div>
          </motion.div>

          <motion.div
            animate={{ opacity: 1, scale: 1 }}
            className="relative min-h-[520px]"
            initial={{ opacity: 0, scale: 0.96 }}
            transition={{ delay: 0.12, duration: 0.55 }}
          >
            <div className="absolute left-1/2 top-4 h-56 w-40 -translate-x-1/2 rounded-t-full border border-[var(--gold)]/50 bg-[var(--gold)]/10 shadow-2xl shadow-yellow-500/20" />
            <div className="absolute left-1/2 top-32 h-36 w-52 -translate-x-1/2 rounded-lg border border-[var(--gold)]/40 bg-[#07130f]/60" />
            <div className="pitch absolute inset-x-0 bottom-0 h-[430px] rounded-lg shadow-2xl shadow-black/40" />
            {[
              ["🇧🇷", 18, 73],
              ["🇦🇷", 32, 54],
              ["🇫🇷", 50, 70],
              ["🇩🇪", 66, 52],
              ["🇯🇵", 82, 74],
              ["🇪🇸", 50, 32],
            ].map(([flag, left, top]) => (
              <motion.div
                animate={{ y: [0, -8, 0] }}
                className="absolute z-10 grid h-16 w-16 place-items-center rounded-lg border border-white/20 bg-[#07130f]/86 text-3xl shadow-lg backdrop-blur"
                key={`${flag}-${left}`}
                style={{ left: `${left}%`, top: `${top}%` }}
                transition={{ duration: 2.6, repeat: Infinity, repeatType: "mirror" }}
              >
                {flag}
              </motion.div>
            ))}
            <div className="glass absolute bottom-6 left-1/2 z-20 w-[min(92%,520px)] -translate-x-1/2 rounded-lg p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase text-slate-400">Neon scoreboard</p>
                  <p className="score-glow text-3xl font-black text-white">7 - 0?</p>
                </div>
                <div className="text-right">
                  <p className="text-xs uppercase text-slate-400">Draft progress</p>
                  <p className="font-bold text-[var(--gold)]">XI loading</p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
}

function HomeAction({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link
      className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 font-bold text-[#07130f] transition hover:bg-[var(--gold)]"
      href={href}
    >
      {icon}
      {label}
      <ArrowRight aria-hidden className="h-4 w-4 transition group-hover:translate-x-0.5" />
    </Link>
  );
}
