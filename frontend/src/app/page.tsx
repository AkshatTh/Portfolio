'use client';

import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';


export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-emerald-500/30">
      
      {/* 
        GAME PLACEHOLDER: 
        This empty div is where the full-screen canvas for the 
        motorcycle side-scrolling intro will eventually go. 
      */}
      <div id="game-canvas-container" className="hidden"></div>

      {/* NAVIGATION */}
      <nav className="fixed top-0 w-full bg-slate-950/80 backdrop-blur-md border-b border-slate-800 z-50 p-4">
        <div className="max-w-5xl mx-auto flex justify-between items-center text-sm font-mono text-emerald-400">
          <span>~/akshat-thakur</span>
          <div className="space-x-6">
            <a href="#about" className="hover:text-emerald-300 transition-colors">./about</a>
            <a href="#projects" className="hover:text-emerald-300 transition-colors">./projects</a>
            <a href="#contact" className="hover:text-emerald-300 transition-colors">./contact</a>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="max-w-5xl mx-auto pt-40 pb-20 px-6 flex flex-col justify-center min-h-[80vh]">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
          Akshat Thakur
        </h1>
        <h2 className="text-xl md:text-2xl text-slate-400 mb-8 max-w-2xl leading-relaxed">
          Computer Science Engineering student focused on <span className="text-emerald-400">low-level systems</span>, <span className="text-emerald-400">Linux</span>, and building resilient <span className="text-emerald-400">MERN stack</span> architectures.
        </h2>
        <div className="flex space-x-4 font-mono text-sm">
          <a href="#projects" className="px-6 py-3 bg-emerald-500 text-slate-950 font-semibold rounded hover:bg-emerald-400 transition-colors">
            Deploy Projects
          </a>
          <a href="https://github.com/yourusername" target="_blank" className="px-6 py-3 border border-slate-700 rounded hover:border-slate-500 transition-colors">
            cat github.md
          </a>
        </div>
      </section>

      {/* ABOUT / SKILLS SECTION */}
      <section id="about" className="bg-slate-900 border-y border-slate-800 py-20 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">System Architecture Over AIML</h3>
            <p className="text-slate-400 leading-relaxed mb-4">
              I'm currently navigating my 4th semester at SRM IST Trichy. While the industry rushes toward AI, my passion lies under the hood: understanding how servers talk, how databases scale, and how to lock down endpoints.
            </p>
            <p className="text-slate-400 leading-relaxed">
              When I'm not configuring Arch Linux or tweaking DevOps pipelines, I'm usually documenting my engineering journey or building out full-stack applications.
            </p>
          </div>
          <div className="bg-slate-950 p-6 rounded-lg border border-slate-800 font-mono text-sm">
            <div className="text-emerald-400 mb-2">$ systemctl status core-skills</div>
            <ul className="space-y-2 text-slate-300">
              <li><span className="text-slate-500">[+]</span> Backend: Node.js, Express, Socket.io</li>
              <li><span className="text-slate-500">[+]</span> Database: MongoDB, Data Modeling</li>
              <li><span className="text-slate-500">[+]</span> Frontend: React, Next.js, Tailwind</li>
              <li><span className="text-slate-500">[+]</span> Systems: Linux (EndeavourOS), Bash, Docker</li>
              <li><span className="text-slate-500">[+]</span> Mobile: Android (Jetpack Compose)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="max-w-5xl mx-auto py-20 px-6">
        <h3 className="text-3xl font-bold text-white mb-12">Recent Builds</h3>
        <div className="grid md:grid-cols-2 gap-6">
          
          {/* Project 1 */}
          <div className="group bg-slate-900 p-8 rounded-xl border border-slate-800 hover:border-emerald-500/50 transition-colors relative overflow-hidden">
            <h4 className="text-xl font-bold text-white mb-2">Nutrio</h4>
            <p className="text-slate-400 text-sm mb-6">Nutrition intelligence and grocery management system. Drafted utility patent for the underlying architecture.</p>
            <div className="flex gap-2 text-xs font-mono text-emerald-400">
              <span className="bg-emerald-950/50 px-2 py-1 rounded">MERN</span>
              <span className="bg-emerald-950/50 px-2 py-1 rounded">System Design</span>
            </div>
          </div>

          {/* Project 2 */}
          <div className="group bg-slate-900 p-8 rounded-xl border border-slate-800 hover:border-emerald-500/50 transition-colors relative overflow-hidden">
            <h4 className="text-xl font-bold text-white mb-2">DeepCheck Guard</h4>
            <p className="text-slate-400 text-sm mb-6">Browser extension engineered to detect deepfakes and digital scams utilizing AI integration.</p>
            <div className="flex gap-2 text-xs font-mono text-emerald-400">
              <span className="bg-emerald-950/50 px-2 py-1 rounded">Extension API</span>
              <span className="bg-emerald-950/50 px-2 py-1 rounded">Cybersecurity</span>
            </div>
          </div>

          {/* Project 3 */}
          <div className="group bg-slate-900 p-8 rounded-xl border border-slate-800 hover:border-emerald-500/50 transition-colors relative overflow-hidden">
            <h4 className="text-xl font-bold text-white mb-2">SplitR</h4>
            <p className="text-slate-400 text-sm mb-6">A full-stack budget-splitting application with optimized database querying and secure deployment.</p>
            <div className="flex gap-2 text-xs font-mono text-emerald-400">
              <span className="bg-emerald-950/50 px-2 py-1 rounded">Node.js</span>
              <span className="bg-emerald-950/50 px-2 py-1 rounded">MongoDB</span>
            </div>
          </div>

           {/* Project 4 */}
           <div className="group bg-slate-900 p-8 rounded-xl border border-slate-800 hover:border-emerald-500/50 transition-colors relative overflow-hidden">
            <h4 className="text-xl font-bold text-white mb-2">Connect Board</h4>
            <p className="text-slate-400 text-sm mb-6">An interactive whiteboard platform allowing for collaborative drawing</p>
            <div className="flex gap-2 text-xs font-mono text-emerald-400">
              <span className="bg-emerald-950/50 px-2 py-1 rounded">Socket</span>
              <span className="bg-emerald-950/50 px-2 py-1 rounded"> react Canvas</span>
            </div>
          </div>

        </div>
      </section>

      {/* WALL PLACEHOLDER */}
      <section className="bg-slate-900 py-20 px-6 border-t border-slate-800">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Interactive Graffiti Wall</h3>
          <p className="text-slate-400 mb-8">This is where the real-time WebSocket canvas will be rendered.</p>
          <div className="w-full h-96 border-2 border-dashed border-slate-700 rounded-lg flex items-center justify-center text-slate-600 font-mono">
            [ Canvas Component Mounts Here ]
          </div>
        </div>
      </section>

    </main>
  );
}