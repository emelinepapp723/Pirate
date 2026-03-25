/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Anchor, Gem, Map, Ship, Skull } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] overflow-hidden selection:bg-amber-500/30">
      {/* Hero Section */}
      <header className="relative h-screen flex flex-col items-center justify-center text-center px-4">
        {/* Background Atmosphere */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,24,0.15),transparent_70%)]" />
          <div className="absolute bottom-0 w-full h-64 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <Skull className="w-20 h-20 mx-auto mb-6 text-amber-500 opacity-80" />
          <h1 className="text-7xl md:text-9xl font-pirate text-amber-500 tracking-wider mb-4 drop-shadow-[0_0_15px_rgba(245,158,11,0.3)]">
            THE PIRATE'S COVE
          </h1>
          <p className="text-xl md:text-2xl font-light text-amber-100/60 max-w-2xl mx-auto italic">
            "Dead men tell no tales, but the treasure remains for those brave enough to seek it."
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2 text-amber-500/40">
            <span className="text-xs uppercase tracking-[0.3em]">Scroll to Explore</span>
            <div className="w-px h-12 bg-gradient-to-b from-amber-500/40 to-transparent" />
          </div>
        </motion.div>
      </header>

      {/* Features/Sections */}
      <main className="max-w-7xl mx-auto px-6 py-32 space-y-40">
        <section className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/20 bg-amber-500/5 text-amber-500 text-xs uppercase tracking-widest">
              <Map className="w-3 h-3" />
              <span>The Journey</span>
            </div>
            <h2 className="text-5xl font-pirate text-amber-100">Chart Your Course</h2>
            <p className="text-lg text-amber-100/60 leading-relaxed">
              Navigate through treacherous waters and uncharted islands. Our maps are drawn in blood and gold, 
              guiding you to the riches that lie beneath the shifting sands.
            </p>
            <button className="group flex items-center gap-3 text-amber-500 font-medium hover:text-amber-400 transition-colors">
              <span>View the Maps</span>
              <div className="w-8 h-px bg-amber-500 group-hover:w-12 transition-all" />
            </button>
          </motion.div>
          <div className="relative aspect-square rounded-2xl overflow-hidden border border-amber-500/10 bg-[#111]">
             <img 
               src="https://images.unsplash.com/photo-1599408162172-7a42e43b99d8?q=80&w=1000&auto=format&fit=crop" 
               alt="Old Map" 
               className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
               referrerPolicy="no-referrer"
             />
          </div>
        </section>

        <section className="grid md:grid-cols-3 gap-8">
          {[
            { icon: Ship, title: "The Fleet", desc: "Sturdy vessels built for the roughest seas." },
            { icon: Gem, title: "The Loot", desc: "Gold, jewels, and artifacts of legends." },
            { icon: Anchor, title: "The Port", desc: "A safe haven for the weary buccaneer." },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-2xl border border-amber-500/10 bg-[#111] hover:border-amber-500/30 transition-all group"
            >
              <item.icon className="w-10 h-10 text-amber-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-pirate text-amber-100 mb-3">{item.title}</h3>
              <p className="text-amber-100/50">{item.desc}</p>
            </motion.div>
          ))}
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-amber-500/10 py-20 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <Skull className="w-8 h-8 text-amber-500" />
            <span className="font-pirate text-2xl text-amber-100">THE PIRATE'S COVE</span>
          </div>
          <div className="flex gap-8 text-amber-100/40 text-sm uppercase tracking-widest">
            <a href="#" className="hover:text-amber-500 transition-colors">Articles</a>
            <a href="#" className="hover:text-amber-500 transition-colors">Code</a>
            <a href="#" className="hover:text-amber-500 transition-colors">Treasures</a>
          </div>
          <p className="text-amber-100/20 text-xs">
            © 1726 The Pirate's Cove. All rights reserved by the Captain.
          </p>
        </div>
      </footer>
    </div>
  );
}
