import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
// shadcn/ui components are assumed available in the environment
import { Button } from "@/components/ui/button";

/*
  PRO ARCade - Single-file React app (App.jsx)
  - Tailwind CSS utility classes (assumes Tailwind is configured)
  - React Router for pages
  - Framer Motion for subtle animations
  - shadcn/ui Button for consistent styling (optional replaceable)

  How to use:
  1. Create a Vite + React project: `npm create vite@latest pro-arcade -- --template react`
  2. Install deps: `npm i react-router-dom framer-motion @radix-ui/react-primitive` (and shadcn if you use it)
  3. Add Tailwind per Tailwind docs (postcss/tailwind.config.js)
  4. Replace src/App.jsx with this file and run `npm run dev`

  This single-file app demonstrates a pro layout, accessible components, routing, and a games iframe route
*/

const games = [
  {
    id: "Turkey Cooking Simulator",
    title: "Turkey Cooking Simulator",
    desc: "It is another Thanksgiving holiday, a time of retrospection and blessings.",
    path: "/Cooking/game-off-2013-main/index.html",
    thumbnail: "assets\turkey-7098000_640.png",
  },
  {
    id: "diablo",
    title: "diablo II",
    desc: "Shooting game with a retro feel.",
    path: "/Diablo/diablo-js-master/index.html",
    thumbnail: "assets\ai-generated-9269253_640.jpg",
  },
  {
    id: "Captain Rogers: Asteroid Belt of Sirius",
    title: "Captain Rogers: Asteroid Belt of Sirius",
    desc: "Endless runner — tap to fly, don't hit pipes.",
    path: "/Cap/Captain-Rogers-master/index.html",
    thumbnail: "assets\captain-555410_640.png",
  },
];

function Header() {
  return (
    <header className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-2xl font-bold">🎮</div>
          <div>
            <h1 className="text-lg font-semibold">Pro Arcade</h1>
            <p className="text-xs text-slate-300">Self-hosted games & pro UX</p>
          </div>
        </Link>

        <nav className="flex items-center gap-4">
          <Link to="/" className="text-sm hover:underline">Home</Link>
          <Link to="/games" className="text-sm hover:underline">Games</Link>
          <Link to="/about" className="text-sm hover:underline">About</Link>
          <Link to="/contact" className="text-sm hover:underline">Contact</Link>
          <Link to="/dashboard" className="hidden md:inline-block">
            <Button>Dashboard</Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="bg-slate-50 dark:bg-slate-900 py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900 dark:text-white"
        >
          Build a modern, self-hosted game arcade — fast.
        </motion.h2>
        <p className="mt-4 text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          Production-ready layout with routing, accessible components, and a clean design that scales from phone to big screens.
        </p>

        <div className="mt-8 flex items-center justify-center gap-4">
          <Link to="/games">
            <Button>Play Games</Button>
          </Link>
          <a href="#features" className="text-sm text-slate-500 hover:underline">Learn more</a>
        </div>
      </div>
    </section>
  );
}

function GamesGrid() {
  return (
    <section id="games" className="max-w-6xl mx-auto px-6 py-12">
      <h3 className="text-2xl font-bold mb-6">Featured Games</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((g) => (
          <motion.article
            key={g.id}
            whileHover={{ scale: 1.02 }}
            className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow-md"
          >
            <img src={g.thumbnail} alt={`${g.title} thumbnail`} className="w-full h-40 object-cover rounded-md mb-3" />
            <h4 className="text-lg font-semibold">{g.title}</h4>
            <p className="text-sm text-slate-500 dark:text-slate-300 mt-2">{g.desc}</p>
            <div className="mt-4 flex gap-2">
              <Link to={`/play/${g.id}`} className="inline-block">
                <Button>Play</Button>
              </Link>
              <a href={g.path} download className="ml-auto text-xs text-slate-400">Download</a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-12">
      <h3 className="text-2xl font-bold">About Pro Arcade</h3>
      <p className="mt-4 text-slate-600 dark:text-slate-300">
        This project bundles fully open-source HTML5 games into a polished React frontend so you can ship a portfolio-ready site quickly.
        Host the games under public/ and link to them with the integrated player. Designed for performance, accessibility, and long-term maintainability.
      </p>
      <ul className="mt-4 space-y-2 text-sm text-slate-500">
        <li>• Self-hosted games — no third-party embeds</li>
        <li>• Responsive layout and keyboard-first controls</li>
        <li>• Ready for deployment to Vercel, Netlify, or any static host</li>
      </ul>
    </section>
  );
}

function Contact() {
  return (
    <section className="max-w-2xl mx-auto px-6 py-12">
      <h3 className="text-2xl font-bold">Contact</h3>
      <p className="mt-2 text-slate-500">Drop me a message — this form is client-side only (replace with your backend endpoint).</p>
      <form className="mt-4 space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label className="block text-sm">Name</label>
          <input className="mt-1 w-full rounded-md border px-3 py-2" placeholder="Your name" />
        </div>
        <div>
          <label className="block text-sm">Email</label>
          <input className="mt-1 w-full rounded-md border px-3 py-2" placeholder="you@domain.com" />
        </div>
        <div>
          <label className="block text-sm">Message</label>
          <textarea className="mt-1 w-full rounded-md border px-3 py-2" rows={4} placeholder="What's up?" />
        </div>
        <div className="flex items-center gap-3">
          <Button type="submit">Send</Button>
          <span className="text-xs text-slate-400">(No backend configured — use Formspree, Netlify Forms, or your own API)</span>
        </div>
      </form>
    </section>
  );
}

function Player() {
  const { id } = useParams();
  const game = games.find((g) => g.id === id);
  if (!game) return <div className="p-12">Game not found</div>;

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h3 className="text-2xl font-bold mb-4">Playing: {game.title}</h3>
      <div className="aspect-w-16 aspect-h-9 bg-black rounded-md overflow-hidden">
        {/* The iframe points to the local static path where you put the game's index.html */}
        <iframe
          title={game.title}
          src={game.path}
          className="w-full h-[70vh] border-0"
          allowFullScreen
        ></iframe>
      </div>
      <div className="mt-4 flex gap-3">
        <Link to="/games">
          <Button>Back to Games</Button>
        </Link>
        <a href={game.path} download className="underline text-sm text-slate-500">Download Game Files</a>
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <h3 className="text-2xl font-bold">Admin Dashboard</h3>
      <p className="mt-2 text-slate-500">Metrics placeholders — plug in Plausible, Google Analytics, or a custom backend.</p>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow">Users: <strong>—</strong></div>
        <div className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow">Plays Today: <strong>—</strong></div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mt-12 bg-slate-900 text-slate-400 py-6">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p>© {new Date().getFullYear()} Pro Arcade. Built with ❤️ and a pinch of JavaScript.</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-white flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <GamesGrid />
                </>
              }
            />
            <Route path="/games" element={<GamesGrid />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/play/:id" element={<Player />} />
            <Route path="*" element={<div className="p-12">Page not found</div>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
