'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

// Real brand examples with generated logos
const brandShowcase = [
  { 
    name: 'Nexflow', 
    tagline: 'Flow with innovation',
    image: '/logos/nexflow.png',
    industry: 'Tech Startup'
  },
  { 
    name: 'Bloom & Co', 
    tagline: 'Nurture your glow',
    image: '/logos/bloom.png',
    industry: 'Wellness'
  },
  { 
    name: 'Pulse', 
    tagline: 'Feel the energy',
    image: '/logos/pulse.png',
    industry: 'Fitness'
  },
  { 
    name: 'Ember Roast', 
    tagline: 'Crafted with passion',
    image: '/logos/ember.png',
    industry: 'Coffee'
  },
  { 
    name: 'Vault', 
    tagline: 'Your wealth, secured',
    image: '/logos/vault.png',
    industry: 'Finance'
  },
  { 
    name: 'Pawsome', 
    tagline: 'Love in every paw',
    image: '/logos/pawsome.png',
    industry: 'Pet Care'
  },
  { 
    name: 'Cloudly', 
    tagline: 'Scale without limits',
    image: '/logos/cloudly.png',
    industry: 'SaaS'
  },
];

const testimonials = [
  {
    quote: "I'm not a designer, when I had to make a logo I found myself staring at a blank screen. LogoForge made the process actually enjoyable.",
    name: "Sarah Chen",
    role: "CEO, Nexflow",
    avatar: "/logos/nexflow.png"
  },
  {
    quote: "I tried other logo makers and LogoForge is the best value. Quality is exceptional and includes a complete branding solution.",
    name: "Marcus Williams",
    role: "Founder, Vault Financial",
    avatar: "/logos/vault.png"
  },
  {
    quote: "From idea to complete brand in 15 minutes. The AI understood exactly what I wanted for my wellness brand.",
    name: "Emily Rodriguez",
    role: "Founder, Bloom & Co",
    avatar: "/logos/bloom.png"
  }
];

export default function Home() {
  const [businessName, setBusinessName] = useState('');

  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/30">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-2xl font-black text-gray-900 tracking-tight">
              LOGO<span className="text-amber-500">FORGE</span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#showcase" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">Examples</a>
            <a href="#features" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">Features</a>
            <a href="#pricing" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">Pricing</a>
          </nav>
          <Link href="/create" className="hidden md:inline-flex px-5 py-2.5 bg-gray-900 text-white rounded-full font-semibold hover:bg-gray-800 transition-colors">
            Start Creating
          </Link>
        </div>
      </header>

      {/* Hero Section - Yellow like Brandmark */}
      <section className="pt-24 relative" style={{ background: 'linear-gradient(135deg, #FCD34D 0%, #FBBF24 50%, #F59E0B 100%)' }}>
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Text */}
            <div className="relative z-10">
              <h1 className="text-5xl lg:text-6xl font-black text-gray-900 leading-[1.1] mb-6">
                Create a unique, professional logo for your business
              </h1>
              <p className="text-xl text-gray-800/80 mb-8 leading-relaxed max-w-lg">
                Kickstart your brand with business card designs, social media graphics, 
                and more — all powered by AI that understands your vision.
              </p>
              
              {/* CTA Input */}
              <div className="bg-white rounded-2xl p-2 shadow-2xl shadow-amber-900/20 max-w-md">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Enter your business name"
                    className="flex-1 px-4 py-3 text-lg border-0 outline-none bg-transparent"
                  />
                  <Link href={`/create${businessName ? `?name=${encodeURIComponent(businessName)}` : ''}`}>
                    <button className="px-6 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-colors whitespace-nowrap">
                      Create my logo
                    </button>
                  </Link>
                </div>
              </div>
              
              <p className="text-gray-700/70 text-sm mt-4">
                ✨ Generate unlimited logos for free
              </p>

              {/* Testimonial in hero like Brandmark */}
              <div className="mt-10 p-4 bg-white/60 backdrop-blur rounded-xl max-w-md">
                <p className="text-gray-700 italic text-sm mb-3">
                  "I'm not a designer, when I had to make a logo I found myself staring at a blank screen. LogoForge made the process actually enjoyable"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500" />
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">Sarah Chen</p>
                    <p className="text-gray-600 text-xs">CEO, Nexflow</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Hero Image */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/hero-image.png"
                  alt="AI Logo Design Experience"
                  width={800}
                  height={500}
                  className="w-full h-auto"
                  priority
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-white px-4 py-2 rounded-full shadow-lg font-bold text-gray-900 text-sm">
                ⚡ AI-Powered
              </div>
            </div>
          </div>
        </div>

        {/* Wave transition */}
        <svg className="w-full h-20 -mb-1" viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80L1440 80L1440 0C1440 0 1140 60 720 60C300 60 0 0 0 0L0 80Z" fill="white"/>
        </svg>
      </section>

      {/* Build a beautiful brand section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4">
              Build a beautiful brand<br/>on time and on budget
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Kickstart your business with thousands of ready-to-use design assets.
            </p>
          </div>

          {/* Asset grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { icon: '📄', label: 'Logo source files' },
              { icon: '📘', label: 'Brand guide' },
              { icon: '🌐', label: 'One-page websites' },
              { icon: '👤', label: 'Social profile icons' },
              { icon: '💼', label: 'Business card designs' },
              { icon: '✨', label: 'Animated designs' },
              { icon: '📑', label: 'Invoice templates' },
              { icon: '🖼️', label: 'Mockup designs' },
            ].map((item, i) => (
              <div key={i} className="p-4">
                <span className="text-3xl mb-2 block">{item.icon}</span>
                <span className="text-gray-700 font-medium text-sm">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Customer Creations - Like Brandmark */}
      <section id="showcase" className="py-20" style={{ background: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-white mb-4">
              Latest customer creations
            </h2>
            <p className="text-xl text-white/80">
              See why millions of users have created a logo with LogoForge
            </p>
          </div>

          {/* Logo Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {brandShowcase.map((brand, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="aspect-square relative mb-4 flex items-center justify-center bg-gray-50 rounded-xl overflow-hidden">
                  <Image
                    src={brand.image}
                    alt={brand.name}
                    width={200}
                    height={200}
                    className="w-3/4 h-3/4 object-contain"
                  />
                </div>
                <h3 className="font-bold text-gray-900 text-lg">{brand.name}</h3>
                <p className="text-gray-500 text-sm">{brand.tagline}</p>
                <span className="inline-block mt-2 text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                  {brand.industry}
                </span>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/create">
              <button className="px-8 py-4 bg-white text-gray-900 rounded-full font-bold text-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                Create Your Logo →
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Gen AI + Human Inspiration Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-amber-500 font-bold text-sm uppercase tracking-wider">How it works</span>
              <h2 className="text-4xl font-black text-gray-900 mt-2 mb-6">
                Gen AI + Human inspiration
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Use our exclusive hand-crafted fonts & templates or create a unique icon 
                with Generative AI that understands your brand personality.
              </p>
              
              <div className="space-y-4">
                {[
                  { title: 'AI understands your vision', desc: 'Describe your brand and watch the magic happen' },
                  { title: 'Color psychology built-in', desc: 'Get palettes that evoke the right emotions' },
                  { title: 'Instant customization', desc: 'Edit text, colors, and layout in real-time' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{item.title}</h4>
                      <p className="text-gray-600 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Logo creation preview */}
            <div className="bg-gray-50 rounded-3xl p-8">
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-gradient-to-br from-blue-400 to-purple-500">
                      <Image src="/logos/nexflow.png" alt="Logo" width={64} height={64} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="font-black text-2xl text-gray-900">nexflow</h3>
                      <p className="text-gray-500 text-sm">flow with innovation</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 justify-center">
                  {['#4F46E5', '#818CF8', '#C4B5FD', '#1F2937', '#F3F4F6'].map((color, i) => (
                    <div 
                      key={i}
                      className="w-10 h-10 rounded-full shadow-sm border-2 border-white"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
                <div className="flex gap-2 text-sm text-gray-600 justify-center">
                  <span className="px-3 py-1 bg-white rounded-full">Modern</span>
                  <span className="px-3 py-1 bg-white rounded-full">Tech</span>
                  <span className="px-3 py-1 bg-white rounded-full">Innovative</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section - Teal */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #2DD4BF 0%, #14B8A6 100%)' }}>
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { icon: '⚡', title: 'No more designer anxiety', desc: 'Get your logo instantly, not in weeks.' },
              { icon: '🔧', title: 'Need a tweak to your design?', desc: "We'll do it for you, absolutely free." },
              { icon: '💰', title: 'No monthly charges', desc: 'Pay once, get access to our branding tools forever.' },
              { icon: '©️', title: 'Full copyright included', desc: 'For use in commercial and personal projects.' },
              { icon: '♾️', title: 'Unlimited revisions', desc: 'Modify your logo at any time, even after purchase.' },
              { icon: '📁', title: 'All file formats', desc: 'SVG, PNG, PDF — ready for print or web.' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 text-white">
                <span className="text-3xl">{item.icon}</span>
                <div>
                  <h4 className="font-bold text-lg">{item.title}</h4>
                  <p className="text-white/80">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-black text-gray-900 text-center mb-12">
            Loved by entrepreneurs worldwide
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm">
                <p className="text-gray-700 mb-6 leading-relaxed">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100">
                    <Image src={t.avatar} alt={t.name} width={48} height={48} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{t.name}</p>
                    <p className="text-gray-500 text-sm">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-gray-900 mb-4">Simple pricing</h2>
            <p className="text-xl text-gray-600">Start free, pay only when you love your logo</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Free */}
            <div className="bg-gray-50 rounded-3xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Free</h3>
              <div className="mb-6">
                <span className="text-5xl font-black text-gray-900">$0</span>
              </div>
              <ul className="space-y-3 mb-8">
                {['AI brand wizard', '3 logo concepts', 'Low-res preview', 'Basic editing'].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-gray-600">
                    <span className="text-green-500">✓</span> {f}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 border-2 border-gray-900 text-gray-900 rounded-xl font-bold hover:bg-gray-900 hover:text-white transition-colors">
                Get Started
              </button>
            </div>

            {/* Pro - Featured */}
            <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl p-8 transform md:-translate-y-4 shadow-xl">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-gray-900">Pro</h3>
                <span className="bg-gray-900 text-white px-3 py-1 rounded-full text-xs font-bold">POPULAR</span>
              </div>
              <div className="mb-6">
                <span className="text-5xl font-black text-gray-900">$29</span>
                <span className="text-gray-700 ml-2">one-time</span>
              </div>
              <ul className="space-y-3 mb-8">
                {['Everything in Free', 'Unlimited concepts', 'High-res downloads', 'SVG + PNG + PDF', 'Brand kit included'].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-gray-900">
                    <span className="text-gray-900">✓</span> {f}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-colors">
                Get Pro
              </button>
            </div>

            {/* Business */}
            <div className="bg-gray-50 rounded-3xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Business</h3>
              <div className="mb-6">
                <span className="text-5xl font-black text-gray-900">$79</span>
                <span className="text-gray-500 ml-2">one-time</span>
              </div>
              <ul className="space-y-3 mb-8">
                {['Everything in Pro', 'Logo variations', 'Social media kit', 'Brand guidelines', 'Priority support'].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-gray-600">
                    <span className="text-green-500">✓</span> {f}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 border-2 border-gray-900 text-gray-900 rounded-xl font-bold hover:bg-gray-900 hover:text-white transition-colors">
                Get Business
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #FCD34D 0%, #FBBF24 100%)' }}>
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6">
            Create your unique logo design
          </h2>
          <p className="text-xl text-gray-800/80 mb-8">
            Generate unlimited logos for free
          </p>
          <Link href="/create">
            <button className="px-10 py-4 bg-gray-900 text-white rounded-full font-bold text-lg hover:bg-gray-800 transition-colors shadow-xl">
              Create my logo
            </button>
          </Link>
        </div>
      </section>

      {/* Colorful Footer like Brandmark */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-between gap-8 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="font-black text-xl">LOGOFORGE</span>
            </div>
            <div className="flex gap-6 text-gray-400 text-sm">
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Privacy policy</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
          
          {/* Color blocks like Brandmark */}
          <div className="flex gap-2">
            {['#22C55E', '#FBBF24', '#3B82F6', '#EF4444', '#F97316', '#8B5CF6', '#EC4899', '#14B8A6'].map((color, i) => (
              <div key={i} className="h-2 flex-1 rounded-full" style={{ backgroundColor: color }} />
            ))}
          </div>
          
          <p className="text-gray-500 text-sm text-center mt-8">
            © 2025 LogoForge. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
