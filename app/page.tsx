"use client";

import { useEffect, useState } from "react";
import { BASE_PATH } from "./config";

const SKILLS = [
  { emoji: "🌸", name: "pink-hat hacking", level: "★★★★☆" },
  { emoji: "🐱", name: "social engin33ring", level: "★★★★★" },
  { emoji: "🍓", name: "SQL in your tea", level: "★★★☆☆" },
  { emoji: "🧸", name: "reverse plushineering", level: "★★★★☆" },
  { emoji: "🌙", name: "cozy cryptography", level: "★★★★★" },
  { emoji: "🦴", name: "bone.sh scripting", level: "★★★☆☆" },
];

export default function Home() {
  const [bootLines, setBootLines] = useState<string[]>([]);
  const [bootIndex, setBootIndex] = useState(0);
  const [caret, setCaret] = useState(true);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`${BASE_PATH}/api/boot-lines?count=4`)
      .then((r) => r.json())
      .then((data: { lines: string[] }) => {
        if (!cancelled) setBootLines(data.lines);
      })
      .catch(() => {
        if (!cancelled) setBootLines(["> connection lost ... retry? (y/n)"]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (bootLines.length === 0) return;
    if (bootIndex >= bootLines.length) return;
    const t = setTimeout(() => setBootIndex((i) => i + 1), 520);
    return () => clearTimeout(t);
  }, [bootIndex, bootLines]);

  useEffect(() => {
    const t = setInterval(() => setCaret((c) => !c), 530);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative min-h-full w-full overflow-hidden bg-[#0b0614] font-mono text-pink-100">
      {/* pastel glow blobs */}
      <div className="pointer-events-none absolute -top-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-pink-500/25 blur-3xl" />
      <div className="pointer-events-none absolute top-40 -right-32 h-[32rem] w-[32rem] rounded-full bg-emerald-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 left-1/3 h-[26rem] w-[26rem] rounded-full bg-violet-500/20 blur-3xl" />

      {/* grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,182,222,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(167,243,208,0.25) 1px, transparent 1px)",
          backgroundSize: "42px 42px",
          maskImage:
            "radial-gradient(ellipse at center, black 40%, transparent 85%)",
        }}
      />

      {/* scanlines */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-screen"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, rgba(255,255,255,0.6) 0px, rgba(255,255,255,0.6) 1px, transparent 1px, transparent 3px)",
        }}
      />

      {/* floating emoji */}
      <span className="pointer-events-none absolute left-[6%] top-[18%] animate-[float_7s_ease-in-out_infinite] text-3xl">🌸</span>
      <span className="pointer-events-none absolute right-[9%] top-[28%] animate-[float_9s_ease-in-out_infinite] text-4xl">💾</span>
      <span className="pointer-events-none absolute right-[14%] bottom-[12%] animate-[float_6s_ease-in-out_infinite] text-3xl">🐱‍💻</span>
      <span className="pointer-events-none absolute left-[11%] bottom-[18%] animate-[float_8s_ease-in-out_infinite] text-3xl">✨</span>

      <main className="relative mx-auto flex w-full max-w-5xl flex-col gap-12 px-6 py-16 sm:py-24">
        {/* top bar */}
        <nav className="flex items-center justify-between text-xs sm:text-sm">
          <div className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-full bg-pink-400 shadow-[0_0_12px_rgba(244,114,182,0.8)]" />
            <span className="inline-block h-3 w-3 rounded-full bg-amber-300 shadow-[0_0_12px_rgba(252,211,77,0.8)]" />
            <span className="inline-block h-3 w-3 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(110,231,183,0.8)]" />
            <span className="ml-3 tracking-widest text-pink-200/70">
              ~/hacker-features/cutie.sh
            </span>
          </div>
          <span className="rounded-full border border-pink-300/30 bg-pink-300/10 px-3 py-1 text-pink-200/80">
            v0.1.33 ♡ beta
          </span>
        </nav>

        {/* hero */}
        <section className="flex flex-col items-center gap-8 text-center">
          <span className="rounded-full border border-emerald-300/40 bg-emerald-300/10 px-4 py-1 text-xs tracking-[0.3em] text-emerald-200">
            // NO EXPERIENCE REQUIRED
          </span>

          <h1 className="text-balance text-5xl font-black leading-[1.05] tracking-tight sm:text-7xl">
            <span className="bg-gradient-to-br from-pink-200 via-fuchsia-300 to-violet-300 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(244,114,182,0.35)]">
              u wanna be a
            </span>
            <br />
            <span className="relative inline-block bg-gradient-to-br from-emerald-200 via-teal-200 to-sky-300 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(110,231,183,0.35)]">
              l33t h4ck3r
              <span className="absolute -right-8 -top-4 text-3xl sm:-right-10 sm:-top-6 sm:text-5xl">
                ⌯
              </span>
            </span>
            <span className="text-pink-100">?</span>
          </h1>

          <p className="max-w-xl text-balance text-base leading-7 text-pink-100/75 sm:text-lg">
            a cozy little bootcamp for soft-hearted keyboard goblins. bring a
            hoodie, leave with{" "}
            <span className="text-emerald-200">root privileges</span> (and maybe
            a friend).
          </p>

          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <a
              href="#enroll"
              className="group relative inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-pink-400 to-fuchsia-400 px-6 py-3 text-sm font-bold tracking-wide text-pink-950 shadow-[0_0_24px_rgba(244,114,182,0.55)] transition hover:scale-[1.03] hover:shadow-[0_0_32px_rgba(244,114,182,0.8)]"
            >
              <span>./initiate_hack.exe</span>
              <span className="transition-transform group-hover:translate-x-0.5">
                ♡
              </span>
            </a>
            <a
              href="#curriculum"
              className="inline-flex items-center gap-2 rounded-2xl border border-emerald-300/40 bg-emerald-300/5 px-6 py-3 text-sm font-semibold text-emerald-100 transition hover:border-emerald-300/70 hover:bg-emerald-300/10"
            >
              <span>see the spellbook</span>
              <span>✦</span>
            </a>
          </div>
        </section>

        {/* terminal boot card */}
        <section className="mx-auto w-full max-w-2xl">
          <div className="overflow-hidden rounded-2xl border border-pink-300/25 bg-[#130a22]/80 shadow-[0_0_60px_rgba(168,85,247,0.15)] backdrop-blur">
            <div className="flex items-center justify-between border-b border-pink-300/15 bg-pink-300/5 px-4 py-2 text-[11px] text-pink-200/70">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-pink-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-300/80" />
              </div>
              <span>kitten@mainframe: ~</span>
              <span className="opacity-60">tty2</span>
            </div>
            <div className="px-5 py-5 text-sm leading-6 sm:text-[15px]">
              {bootLines.slice(0, bootIndex).map((line, i) => (
                <div
                  key={i}
                  className={
                    i === bootLines.length - 1
                      ? "text-emerald-200"
                      : "text-pink-100/90"
                  }
                >
                  {line}
                </div>
              ))}
              <div className="text-pink-200/80">
                <span>
                  {bootLines.length > 0 && bootIndex >= bootLines.length
                    ? "> _"
                    : ">"}
                </span>
                <span
                  className={
                    "ml-1 inline-block h-4 w-2 translate-y-0.5 bg-pink-200 " +
                    (caret ? "opacity-100" : "opacity-0")
                  }
                />
              </div>
            </div>
          </div>
        </section>

        {/* features */}
        <section id="curriculum" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((s) => (
            <div
              key={s.name}
              className="group relative overflow-hidden rounded-2xl border border-pink-300/20 bg-pink-300/[0.04] p-5 transition hover:-translate-y-0.5 hover:border-pink-300/50 hover:bg-pink-300/[0.08]"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-fuchsia-400/10 blur-2xl transition group-hover:bg-fuchsia-400/25" />
              <div className="mb-3 flex items-center justify-between">
                <span className="text-3xl">{s.emoji}</span>
                <span className="text-xs tracking-widest text-emerald-200">
                  {s.level}
                </span>
              </div>
              <div className="text-base font-semibold text-pink-50">
                {s.name}
              </div>
              <div className="mt-1 text-xs text-pink-100/60">
                module.load(&quot;{s.name.replace(/\s+/g, "_")}&quot;)
              </div>
            </div>
          ))}
        </section>

        {/* signup */}
        <section
          id="enroll"
          className="relative mx-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-pink-300/30 bg-gradient-to-br from-pink-300/10 via-fuchsia-300/5 to-emerald-300/10 p-8 text-center"
        >
          <div className="pointer-events-none absolute -inset-px rounded-3xl [background:conic-gradient(from_0deg,rgba(244,114,182,0.3),rgba(110,231,183,0.3),rgba(167,139,250,0.3),rgba(244,114,182,0.3))] opacity-40 blur-xl" />
          <div className="relative">
            <h2 className="text-2xl font-black tracking-tight text-pink-50 sm:text-3xl">
              join the cuddle·net ✿
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-pink-100/70">
              one gentle email a week. zero-day drops, plushie reviews, and the
              occasional{" "}
              <span className="text-emerald-200">buffer overhug</span>.
            </p>

            {submitted ? (
              <div className="mx-auto mt-6 max-w-sm rounded-2xl border border-emerald-300/40 bg-emerald-300/10 px-5 py-4 text-emerald-100">
                ✓ access granted. check your inbox, agent {email.split("@")[0] || "kitten"} ♡
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.includes("@")) setSubmitted(true);
                }}
                className="mx-auto mt-6 flex max-w-md flex-col gap-2 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="kitten@mainframe.net"
                  className="flex-1 rounded-2xl border border-pink-300/30 bg-[#0b0614]/70 px-4 py-3 text-sm text-pink-50 placeholder:text-pink-200/40 focus:border-pink-300/80 focus:outline-none focus:ring-2 focus:ring-pink-300/30"
                />
                <button
                  type="submit"
                  className="rounded-2xl bg-gradient-to-r from-emerald-300 to-teal-300 px-5 py-3 text-sm font-bold text-emerald-950 shadow-[0_0_24px_rgba(110,231,183,0.4)] transition hover:scale-[1.03]"
                >
                  sudo join ♡
                </button>
              </form>
            )}
            <p className="mt-3 text-[11px] tracking-widest text-pink-100/50">
              no spam · only uwu · unsubscribe with <code>rm -rf</code>
            </p>
          </div>
        </section>

        <footer className="flex flex-col items-center gap-1 pb-4 text-[11px] text-pink-100/40">
          <span>made with ♡ + ☕ + a little bit of chaos</span>
          <span>no mainframes were harmed in the making of this site.</span>
        </footer>
      </main>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(-3deg); }
          50% { transform: translateY(-14px) rotate(4deg); }
        }
      `}</style>
    </div>
  );
}
