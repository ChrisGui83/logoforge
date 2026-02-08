'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { WizardChat } from '@/components/wizard/WizardChat';

export default function CreatePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center shadow-lg shadow-teal-500/30">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-xl font-bold text-gray-900">LogoForge</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-gray-500 text-sm hidden md:inline">Need help?</span>
            <button className="text-teal-600 hover:text-teal-700 font-medium text-sm">
              Contact Support
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left - Wizard */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
              {/* Progress steps */}
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-100">
                <div className="flex items-center gap-2 text-sm">
                  <span className="w-6 h-6 rounded-full bg-teal-500 text-white flex items-center justify-center text-xs font-bold">1</span>
                  <span className="text-gray-700 font-medium">Brand Info</span>
                  <span className="text-gray-300 mx-2">→</span>
                  <span className="w-6 h-6 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center text-xs font-bold">2</span>
                  <span className="text-gray-400">Style</span>
                  <span className="text-gray-300 mx-2">→</span>
                  <span className="w-6 h-6 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center text-xs font-bold">3</span>
                  <span className="text-gray-400">Generate</span>
                </div>
              </div>
              
              {/* Chat wizard */}
              <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading...</div>}>
                <WizardChat />
              </Suspense>
            </div>
          </div>

          {/* Right - Preview */}
          <div className="lg:col-span-2">
            <div className="sticky top-24">
              <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-100">
                  <h3 className="font-semibold text-gray-900">Live Preview</h3>
                </div>
                <div className="p-6">
                  <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl flex items-center justify-center">
                    <div className="text-center text-gray-400">
                      <div className="w-16 h-16 mx-auto mb-3 rounded-xl bg-gray-200 flex items-center justify-center">
                        <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <p className="text-sm">Your logo will appear here</p>
                    </div>
                  </div>
                  
                  {/* Color palette placeholder */}
                  <div className="mt-6">
                    <p className="text-sm text-gray-500 mb-2">Color Palette</p>
                    <div className="flex gap-2">
                      {[1,2,3,4,5].map((i) => (
                        <div key={i} className="w-8 h-8 rounded-full bg-gray-200" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Tips card */}
              <div className="mt-6 bg-teal-50 rounded-xl p-6 border border-teal-100">
                <h4 className="font-semibold text-teal-900 mb-2">💡 Pro Tip</h4>
                <p className="text-teal-700 text-sm">
                  Be specific about your brand's personality. Words like "modern", "playful", 
                  or "professional" help our AI create better matches.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
