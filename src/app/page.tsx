'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

// Sample logos for showcase
const sampleLogos = [
  { name: 'Luminary', colors: ['#2DD4BF', '#14B8A6'], style: 'modern' },
  { name: 'Nexus', colors: ['#8B5CF6', '#6D28D9'], style: 'bold' },
  { name: 'Ember', colors: ['#FB7185', '#F43F5E'], style: 'warm' },
  { name: 'Zephyr', colors: ['#38BDF8', '#0EA5E9'], style: 'fresh' },
  { name: 'Forge', colors: ['#FBBF24', '#F59E0B'], style: 'energetic' },
  { name: 'Aurora', colors: ['#A78BFA', '#7C3AED'], style: 'elegant' },
];

export default function Home() {
  const [businessName, setBusinessName] = useState('');

  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center shadow-lg shadow-teal-500/30">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-xl font-bold text-gray-900">LogoForge</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">Features</a>
            <a href="#showcase" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">Examples</a>
            <a href="#pricing" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">Pricing</a>
          </nav>
          <Link href="/create" className="btn-secondary hidden md:inline-flex">
            Sign In
          </Link>
        </div>
      </header>

      {/* Hero Section - Mint */}
      <section className="section-mint pt-32 pb-20 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-white/20 rounded-full blur-2xl" />
        <div className="absolute bottom-10 right-20 w-32 h-32 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute top-40 right-40 w-4 h-4 bg-yellow-300 rounded-full spark" />
        <div className="absolute top-60 left-1/4 w-3 h-3 bg-white rounded-full spark spark-delay-1" />
        <div className="absolute bottom-40 right-1/3 w-5 h-5 bg-yellow-200 rounded-full spark spark-delay-2" />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Text */}
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Create a logo you'll
                <span className="block">actually love</span>
              </h1>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Our AI understands your brand. Get a unique, professional logo 
                with a complete brand kit — in minutes, not weeks.
              </p>
              
              {/* Input + CTA */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Input
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Enter your business name"
                  className="input-hero flex-1 text-lg"
                />
                <Link href={`/create${businessName ? `?name=${encodeURIComponent(businessName)}` : ''}`}>
                  <button className="btn-cta whitespace-nowrap">
                    Create My Logo →
                  </button>
                </Link>
              </div>

              <p className="text-white/70 text-sm">
                ✨ Generate unlimited logos for free • No credit card required
              </p>
            </div>

            {/* Right - Logo Preview */}
            <div className="relative">
              <div className="glass-card p-8 float">
                {/* Mock logo preview */}
                <div className="logo-preview-area aspect-square">
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-xl">
                      <span className="text-4xl font-bold text-white">N</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Nexus</h3>
                    <p className="text-gray-500 text-sm">innovation simplified</p>
                  </div>
                </div>
                {/* Color palette preview */}
                <div className="flex justify-center gap-2 mt-6">
                  {['#8B5CF6', '#A78BFA', '#C4B5FD', '#1F2937', '#F3F4F6'].map((color, i) => (
                    <div 
                      key={i} 
                      className="w-8 h-8 rounded-full shadow-sm border-2 border-white"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
              
              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-yellow-400 text-gray-900 px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                AI-Powered ⚡
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white text-gray-700 px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                10M+ logos created
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By / Social Proof */}
      <section className="py-12 bg-gray-50 pattern-dots">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-center text-gray-500 mb-8 font-medium">Trusted by entrepreneurs worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {['TechCrunch', 'Forbes', 'Entrepreneur', 'Inc.', 'Business Insider'].map((name) => (
              <span key={name} className="text-xl font-bold text-gray-400">{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Features - Bento Grid */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything you need to <span className="gradient-text-mint">build your brand</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From name to logo to complete brand kit — our AI handles it all.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Large feature card */}
            <div className="bento-item bento-large bg-gradient-to-br from-teal-50 to-emerald-50">
              <div className="feature-icon feature-icon-mint">🤖</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">AI Brand Wizard</h3>
              <p className="text-gray-600 mb-6">
                Tell us about your business and our AI creates the perfect logo. 
                It understands color psychology, industry trends, and brand personality.
              </p>
              {/* Mini chat preview */}
              <div className="space-y-3">
                <div className="chat-bubble chat-bubble-ai">
                  What industry is your business in? 🏢
                </div>
                <div className="chat-bubble chat-bubble-user">
                  Tech / Software
                </div>
                <div className="chat-bubble chat-bubble-ai">
                  Great! I'll suggest modern, innovative designs...
                </div>
              </div>
            </div>

            {/* Regular cards */}
            <div className="bento-item bg-gradient-to-br from-rose-50 to-pink-50">
              <div className="feature-icon feature-icon-coral">💡</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Name Generator</h3>
              <p className="text-gray-600">
                Stuck on a name? Our AI brainstorms creative, memorable business names based on your concept.
              </p>
            </div>

            <div className="bento-item bg-gradient-to-br from-violet-50 to-purple-50">
              <div className="feature-icon feature-icon-violet">🎨</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Color Psychology</h3>
              <p className="text-gray-600">
                Get color palettes that evoke the right emotions for your industry and target audience.
              </p>
            </div>

            <div className="bento-item">
              <div className="feature-icon feature-icon-mint">✍️</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Tagline Creator</h3>
              <p className="text-gray-600">
                Generate catchy slogans that capture your brand essence in just a few words.
              </p>
            </div>

            <div className="bento-item bento-large">
              <div className="flex items-start gap-6">
                <div>
                  <div className="feature-icon feature-icon-coral">📦</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Complete Brand Kit</h3>
                  <p className="text-gray-600 mb-4">
                    Get everything you need: logo files, social media graphics, 
                    business cards, brand guidelines, and more.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['SVG', 'PNG', 'PDF', 'Social Kit', 'Brand Guide'].map((item) => (
                      <span key={item} className="px-3 py-1 bg-white rounded-full text-sm text-gray-600 shadow-sm">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                {/* Mock brand kit visual */}
                <div className="hidden lg:block w-48 flex-shrink-0">
                  <div className="space-y-3">
                    <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                      <div className="w-full h-12 bg-gradient-to-r from-teal-400 to-teal-600 rounded" />
                    </div>
                    <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                      <div className="flex gap-2">
                        <div className="w-8 h-8 bg-teal-500 rounded" />
                        <div className="flex-1 space-y-1">
                          <div className="h-2 bg-gray-200 rounded w-3/4" />
                          <div className="h-2 bg-gray-100 rounded w-1/2" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logo Showcase - Coral Section */}
      <section id="showcase" className="section-coral py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Logos created with LogoForge
            </h2>
            <p className="text-xl text-white/90">
              Join millions of entrepreneurs who've built their brand with us
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {sampleLogos.map((logo, i) => (
              <div key={i} className="logo-card">
                <div className="text-center">
                  <div 
                    className="w-14 h-14 mx-auto mb-3 rounded-xl flex items-center justify-center"
                    style={{ background: `linear-gradient(135deg, ${logo.colors[0]} 0%, ${logo.colors[1]} 100%)` }}
                  >
                    <span className="text-xl font-bold text-white">{logo.name[0]}</span>
                  </div>
                  <p className="font-semibold text-gray-800 text-sm">{logo.name}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/create">
              <button className="btn-cta">
                Create Your Logo →
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials - Violet Section */}
      <section className="section-violet py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Loved by entrepreneurs
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "I'm not a designer, but LogoForge made creating my brand actually enjoyable. The AI understood exactly what I wanted.",
                name: "Sarah Chen",
                role: "Founder, Luminary Labs",
                avatar: "S"
              },
              {
                quote: "Best logo maker I've tried. The quality is exceptional and the brand kit saved me thousands on designer fees.",
                name: "Marcus Johnson",
                role: "CEO, NexGen Solutions",
                avatar: "M"
              },
              {
                quote: "From concept to complete brand in 20 minutes. The color psychology feature helped me pick the perfect palette.",
                name: "Emily Rodriguez",
                role: "Founder, Bloom & Co",
                avatar: "E"
              }
            ].map((testimonial, i) => (
              <div key={i} className="testimonial-card">
                <p className="text-white/90 mb-6 leading-relaxed">"{testimonial.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                    <span className="text-white font-bold">{testimonial.avatar}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-white/70 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-gray-50 pattern-grid">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Simple, transparent pricing
            </h2>
            <p className="text-xl text-gray-600">
              Start free, pay only when you love your logo
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Free */}
            <div className="pricing-card">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Free</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">$0</span>
              </div>
              <ul className="space-y-3 mb-8">
                {['AI brand wizard', '3 logo concepts', 'Low-res preview', 'Basic customization'].map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-gray-600">
                    <span className="text-teal-500">✓</span> {feature}
                  </li>
                ))}
              </ul>
              <button className="w-full btn-secondary">Get Started</button>
            </div>

            {/* Pro - Featured */}
            <div className="pricing-card pricing-card-featured transform md:-translate-y-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">Pro</h3>
                <span className="bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">POPULAR</span>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold">$29</span>
                <span className="text-white/80 ml-2">one-time</span>
              </div>
              <ul className="space-y-3 mb-8">
                {['Everything in Free', 'Unlimited concepts', 'High-res downloads', 'SVG + PNG + PDF', 'Brand kit included'].map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-white/90">
                    <span className="text-yellow-300">✓</span> {feature}
                  </li>
                ))}
              </ul>
              <button className="w-full btn-cta">Get Pro</button>
            </div>

            {/* Business */}
            <div className="pricing-card">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Business</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">$79</span>
                <span className="text-gray-500 ml-2">one-time</span>
              </div>
              <ul className="space-y-3 mb-8">
                {['Everything in Pro', 'Multiple logo versions', 'Social media kit', 'Brand guidelines PDF', 'Priority support'].map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-gray-600">
                    <span className="text-teal-500">✓</span> {feature}
                  </li>
                ))}
              </ul>
              <button className="w-full btn-secondary">Get Business</button>
            </div>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center items-center gap-8 mt-12 text-gray-500 text-sm">
            <span>🔒 Secure payment</span>
            <span>💳 No monthly fees</span>
            <span>📄 Full copyright included</span>
            <span>✏️ Unlimited revisions</span>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 section-mint">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to forge your brand?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join 10 million+ entrepreneurs who've created their logo with LogoForge
          </p>
          <Link href="/create">
            <button className="btn-cta text-lg">
              Create My Logo — It's Free →
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span className="font-bold">LogoForge</span>
              </div>
              <p className="text-gray-400 text-sm">
                The most advanced AI logo maker. Create your brand in minutes.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Examples</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Copyright</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
            © 2025 LogoForge. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
