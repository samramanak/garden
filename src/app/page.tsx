"use client";
import React from "react";
import Image from "next/image";

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-green-900 via-pink-700 to-purple-800 text-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-5 bg-purple-900/70 backdrop-blur-md shadow-lg sticky top-0 z-50">
        <h1 className="text-3xl font-bold text-pink-300 italic animate-pulse">🌸 Magic Garden</h1>
        <ul className="flex gap-6 text-lg">
          <li><a href="#home" className="hover:text-yellow-300">Home</a></li>
          <li><a href="#about" className="hover:text-yellow-300">About</a></li>
          <li><a href="#contact" className="hover:text-yellow-300">Contact</a></li>
        </ul>
      </nav>

      {/* Home Section */}
      <section id="home" className="text-center py-16 px-6">
        <h2 className="text-5xl font-extrabold text-yellow-300 mb-4 animate-bounce">
          Welcome to the <span className="text-pink-300">Magic Garden</span>
        </h2>
        <h3 className="text-2xl mb-8 text-cyan-200 font-semibold">
          Created by <span className="text-yellow-400">Samra Manak</span>
        </h3>

        <div className="flex justify-center">
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="/gar1.jpg"
              alt="Magic Garden"
              width={450}
              height={300}
              className="rounded-3xl hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-green-950 py-20 text-center">
        <h2 className="text-4xl font-bold text-yellow-300 mb-6">About the Garden</h2>
        <p className="max-w-3xl mx-auto text-lg text-gray-200 leading-relaxed mb-10">
          The Magic Garden is a place where colors bloom endlessly and dreams come alive. 
          Every flower tells a story, and every breeze whispers peace. 
          Samra Manak invites you to explore this wonderland where nature and beauty live in harmony.
        </p>

        <div className="flex justify-center">
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="/gar2.jpg"
              alt="Beautiful Flowers"
              width={450}
              height={300}
              className="rounded-3xl hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-purple-900/80 py-20 text-center">
        <h2 className="text-4xl font-bold text-yellow-300 mb-8">Contact</h2>
        <p className="text-lg text-gray-200 mb-8 max-w-2xl mx-auto">
          Want to visit the Magic Garden or learn more?  
          Reach out to <span className="text-pink-300 font-semibold">Samra Manak</span> and let the colors guide your way!
        </p>

        <div className="flex justify-center">
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="/gar3.jpg"
              alt="Garden Path"
              width={450}
              height={300}
              className="rounded-3xl hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        <div className="mt-8">
          <p className="text-lg font-medium text-yellow-400">📞 </p>
          <p className="text-sm text-gray-300 italic">Visit and feel the magic of nature!</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-center py-4 text-gray-400">
        <p>© 2025 Magic Garden | Designed by <span className="text-pink-300">Samra Manak</span></p>
      </footer>
    </main>
  );
}
