import React from 'react';
import Image from 'next/image';

interface HeroSectionProps {
  title: string;
  description: string;
}

interface StatProps {
  value: string;
  label: string;
}

interface ValueCardProps {
  icon: string;
  title: string;
  description: string;
}

// Custom Hero Section requested
function HeroSection({ title, description }: HeroSectionProps) {
  return (
    <div className="relative h-[40vh] min-h-65 w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/img/slide-03.jpg"
          alt="Hero background"
          fill
          className="object-cover"
          priority
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bail text-white mb-4 animate-fade-in">
          {title}
        </h1>
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto animate-slide-up">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <div className="bg-slate-50 text-slate-800 font-sans antialiased">
      {/* Integrated Hero Section Component */}
      <HeroSection 
        title="Bangladesh Auto Industries Ltd" 
        description="Pioneering the nation's transition to sustainable mobility with Bangladesh's first homegrown electric vehicles."
      />

      {/* Our Mission & Impact Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 border-b-4 border-emerald-500 w-fit pb-2 mb-6">
            Empowering a Greener Nation
          </h2>
          <p className="text-slate-600 mb-4 leading-relaxed">
            Founded with a vision to revolutionize the automotive landscape, <strong className="font-semibold text-slate-900">BAIL</strong> stands at the forefront of the green revolution in Bangladesh. We aren't just assembling vehicles; we are building an entire ecosystem—from lithium-ion battery plants to a nationwide smart charging network.
          </p>
          <p className="text-slate-600 leading-relaxed">
            By leveraging cutting-edge electric vehicle technology, our mission is to reduce carbon emissions, decrease reliance on fossil fuel imports, and provide affordable, eco-friendly transit solutions for every citizen.
          </p>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 gap-6 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <StatCard value="0%" label="Tailpipe Emissions" />
          <StatCard value="100%" label="Eco-Engineered" />
          <StatCard value="20k+" label="Planned Annual Capacity" />
          <StatCard value="⚡" label="Smart Grid Integration" />
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-slate-100 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Driven by Purpose</h2>
            <p className="text-slate-600 max-w-xl mx-auto">Our roadmap is guided by strict pillars of innovation, sustainability, and national pride.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ValueCard 
              icon="🌱" 
              title="Eco-Sustainability" 
              description="Every weld, battery cell, and software line is optimized to preserve Bangladesh's rich, natural environment." 
            />
            <ValueCard 
              icon="💡" 
              title="Indigenous Innovation" 
              description="Tailoring world-class EV technology to withstand local terrain, climate, and urban density demands." 
            />
            <ValueCard 
              icon="🇧🇩" 
              title="Economic Impact" 
              description="Creating thousands of high-tech engineering and manufacturing jobs, fostering a localized supply chain." 
            />
          </div>
        </div>
      </section>

      {/* CTA / Vision Callout */}
      <section className="py-20 text-center max-w-4xl mx-auto px-6">
        <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-10 md:p-16">
          <h3 className="text-2xl md:text-3xl font-bold text-emerald-950 mb-4">
            The Future is Electric. The Future is Made in Bangladesh.
          </h3>
          <p className="text-emerald-800/80 max-w-2xl mx-auto mb-8">
            Join us as we accelerate toward a cleaner, quieter, and more sustainable tomorrow. Explore our upcoming fleet of electric two-wheelers, commercial vehicles, and passenger cars.
          </p>
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-8 py-3 rounded-xl transition duration-200 shadow-md shadow-emerald-600/10">
            Discover Our Fleet
          </button>
        </div>
      </section>
    </div>
  );
}

// Reusable Sub-components
function StatCard({ value, label }: StatProps) {
  return (
    <div className="p-6 bg-slate-50 rounded-xl text-center border border-slate-100">
      <div className="text-3xl font-extrabold text-emerald-600 mb-1">{value}</div>
      <div className="text-sm font-medium text-slate-500">{label}</div>
    </div>
  );
}

function ValueCard({ icon, title, description }: ValueCardProps) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200/60 hover:shadow-md transition-shadow duration-300">
      <div className="text-4xl mb-4 bg-emerald-50 w-14 h-14 flex items-center justify-center rounded-xl border border-emerald-100">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600 leading-relaxed text-sm">{description}</p>
    </div>
  );
}