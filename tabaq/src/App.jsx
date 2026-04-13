import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Menu from './components/Menu';
import Philosophy from './components/Philosophy';
import Protocol from './components/Protocol';
import GetStarted from './components/GetStarted';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative w-full bg-background min-h-screen">
      <div className="noise-overlay"></div>
      <Navbar />
      <main>
        <Hero />
        <Menu />
        <Protocol />
        <Philosophy />
        <Features />
        <GetStarted />
      </main>
      <Footer />
    </div>
  );
}
