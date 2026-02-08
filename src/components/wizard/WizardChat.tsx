'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { INDUSTRIES, MOODS, STYLES, WizardState } from '@/types';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: string;
  role: 'assistant' | 'user';
  content: string;
  component?: React.ReactNode;
}

const initialState: WizardState = {
  step: 0,
  businessName: '',
  industry: '',
  description: '',
  targetAudience: '',
  mood: [],
  style: '',
  colors: null,
  tagline: '',
  logoPreferences: {
    includeIcon: true,
    iconStyle: 'abstract',
    fontStyle: 'modern',
    layout: 'horizontal',
  },
};

export function WizardChat() {
  const [state, setState] = useState<WizardState>(initialState);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Initial greeting
    addAssistantMessage(
      "Hey! 👋 I'm your AI brand assistant. Let's create an amazing logo together.\n\nWhat's your business name?",
      <div className="flex gap-2 mt-3">
        <button
          onClick={() => handleQuickAction('need-name')}
          className="text-sm px-4 py-2 bg-teal-50 text-teal-700 rounded-full hover:bg-teal-100 transition-colors font-medium"
        >
          💡 Help me brainstorm
        </button>
      </div>
    );
  }, []);

  const addAssistantMessage = (content: string, component?: React.ReactNode) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: Date.now().toString(), role: 'assistant', content, component },
      ]);
      setIsTyping(false);
    }, 500);
  };

  const addUserMessage = (content: string) => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), role: 'user', content },
    ]);
  };

  const handleQuickAction = async (action: string) => {
    switch (action) {
      case 'need-name':
        addUserMessage("I need help coming up with a name");
        addAssistantMessage(
          "I'd love to help! Tell me a bit about your business:\n\n• What product or service do you offer?\n• Any keywords or concepts you want to incorporate?"
        );
        setState((prev) => ({ ...prev, step: 0.5 }));
        break;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userInput = input.trim();
    setInput('');
    addUserMessage(userInput);

    await processStep(userInput);
  };

  const processStep = async (userInput: string) => {
    switch (state.step) {
      case 0:
        setState((prev) => ({ ...prev, businessName: userInput, step: 1 }));
        addAssistantMessage(
          `"${userInput}" — love it! 🎯\n\nWhat industry is ${userInput} in?`,
          <IndustrySelector onSelect={handleIndustrySelect} />
        );
        break;

      case 0.5:
        setIsTyping(true);
        try {
          const response = await fetch('/api/ai/names', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ concept: userInput }),
          });
          const data = await response.json();
          addAssistantMessage(
            "Here are some name ideas based on your concept:",
            <NameSuggestions
              suggestions={data.suggestions || []}
              onSelect={(name) => {
                setState((prev) => ({ ...prev, businessName: name, step: 1 }));
                addUserMessage(name);
                addAssistantMessage(
                  `Great choice! "${name}" has a nice ring to it. 🎯\n\nWhat industry is ${name} in?`,
                  <IndustrySelector onSelect={handleIndustrySelect} />
                );
              }}
            />
          );
        } catch {
          addAssistantMessage("Let me suggest some names — or just type your business name if you have one!");
        }
        break;

      case 1:
        handleIndustrySelect(userInput);
        break;

      case 2:
        setState((prev) => ({ ...prev, description: userInput, step: 3 }));
        addAssistantMessage(
          "Perfect! What vibe should your brand have? Pick all that fit:",
          <MoodSelector
            selected={state.mood}
            onSelect={(moods) => {
              setState((prev) => ({ ...prev, mood: moods, step: 4 }));
              addUserMessage(moods.join(', '));
              addAssistantMessage(
                `${moods.join(' + ')} — great combination! ✨\n\nWho's your ideal customer?`,
              );
            }}
          />
        );
        break;

      case 4:
        setState((prev) => ({ ...prev, targetAudience: userInput, step: 5 }));
        generateColors(userInput);
        break;

      case 5:
        setState((prev) => ({ ...prev, style: userInput, step: 6 }));
        generateTaglines();
        break;

      case 6:
        setState((prev) => ({ ...prev, tagline: userInput, step: 7 }));
        showLogoOptions();
        break;

      default:
        addAssistantMessage("Let me think about that...");
    }
  };

  const handleIndustrySelect = (industry: string) => {
    setState((prev) => ({ ...prev, industry, step: 2 }));
    addUserMessage(industry);
    addAssistantMessage(
      `${industry} — awesome! 🚀\n\nIn a few words, what does ${state.businessName || 'your business'} do? What makes it special?`
    );
  };

  const generateColors = async (audience: string) => {
    setIsTyping(true);
    try {
      const response = await fetch('/api/ai/colors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessName: state.businessName,
          industry: state.industry,
          description: state.description,
          mood: state.mood,
          targetAudience: audience,
        }),
      });
      const data = await response.json();
      addAssistantMessage(
        "Based on your brand's personality, here are some color palettes:",
        <ColorPaletteSelector
          palettes={data.palettes || []}
          onSelect={(palette) => {
            setState((prev) => ({ ...prev, colors: palette, step: 5 }));
            addUserMessage(`Selected: ${palette.reasoning || 'Custom palette'}`);
            addAssistantMessage(
              "Beautiful choice! 🎨\n\nWhat style best describes your brand?",
              <StyleSelector onSelect={handleStyleSelect} />
            );
          }}
        />
      );
    } catch {
      addAssistantMessage("What style best describes your brand?", <StyleSelector onSelect={handleStyleSelect} />);
    }
  };

  const handleStyleSelect = (style: string) => {
    setState((prev) => ({ ...prev, style, step: 6 }));
    addUserMessage(style);
    generateTaglines();
  };

  const generateTaglines = async () => {
    setIsTyping(true);
    try {
      const response = await fetch('/api/ai/taglines', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessName: state.businessName,
          industry: state.industry,
          description: state.description,
          mood: state.mood,
        }),
      });
      const data = await response.json();
      addAssistantMessage(
        "Here are some tagline ideas:",
        <TaglineSuggestions
          suggestions={data.suggestions || []}
          onSelect={(tagline) => {
            setState((prev) => ({ ...prev, tagline, step: 7 }));
            addUserMessage(tagline);
            showLogoOptions();
          }}
          onSkip={() => {
            setState((prev) => ({ ...prev, step: 7 }));
            addUserMessage("Skip tagline");
            showLogoOptions();
          }}
        />
      );
    } catch {
      addAssistantMessage("Would you like a tagline? Type one or skip.");
    }
  };

  const showLogoOptions = () => {
    addAssistantMessage(
      "Almost there! 🎉 What type of logo do you want?",
      <LogoTypeSelector
        onSelect={(preferences) => {
          setState((prev) => ({ ...prev, logoPreferences: preferences, step: 8 }));
          addUserMessage(`${preferences.layout} with ${preferences.iconStyle} icon`);
          addAssistantMessage(
            "Here's your brand summary:\n\n" +
            `📛 **${state.businessName}**\n` +
            `🏢 ${state.industry}\n` +
            `✨ ${state.mood.join(', ')}\n` +
            `🎨 ${state.style}\n` +
            `💬 ${state.tagline || 'No tagline'}\n\n` +
            "Ready to generate your logos?",
            <button
              className="mt-4 btn-cta"
              onClick={generateLogos}
            >
              ✨ Generate My Logos
            </button>
          );
        }}
      />
    );
  };

  const generateLogos = () => {
    addUserMessage("Generate my logos!");
    addAssistantMessage(
      "🎨 Generating your custom logos...",
      <div className="mt-4">
        <div className="flex gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="w-24 h-24 bg-gray-100 rounded-xl animate-pulse" />
          ))}
        </div>
        <p className="text-sm text-gray-500 mt-3">Coming soon: AI-generated logo concepts!</p>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-[500px]">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                  message.role === 'user'
                    ? 'bg-teal-500 text-white'
                    : 'bg-gray-100 text-gray-800'
                }`}
              >
                <p className="whitespace-pre-wrap">{message.content}</p>
                {message.component && <div className="mt-2">{message.component}</div>}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
            <div className="bg-gray-100 rounded-2xl px-4 py-3">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              </div>
            </div>
          </motion.div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-gray-100 bg-white">
        <div className="flex gap-3">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your response..."
            className="flex-1 border-gray-200 focus:border-teal-400 focus:ring-teal-400/20"
          />
          <Button type="submit" className="bg-teal-500 hover:bg-teal-600 text-white px-6">
            Send
          </Button>
        </div>
      </form>
    </div>
  );
}

// Sub-components
function IndustrySelector({ onSelect }: { onSelect: (industry: string) => void }) {
  return (
    <div className="grid grid-cols-2 gap-2 mt-3">
      {INDUSTRIES.slice(0, 8).map((industry) => (
        <button
          key={industry}
          onClick={() => onSelect(industry)}
          className="text-left px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm hover:border-teal-400 hover:bg-teal-50 transition-colors"
        >
          {industry}
        </button>
      ))}
      <button
        onClick={() => onSelect('Other')}
        className="col-span-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm hover:border-teal-400 transition-colors"
      >
        Other...
      </button>
    </div>
  );
}

function MoodSelector({ selected, onSelect }: { selected: string[]; onSelect: (moods: string[]) => void }) {
  const [moods, setMoods] = useState<string[]>(selected);

  const toggle = (mood: string) => {
    setMoods((prev) => prev.includes(mood) ? prev.filter((m) => m !== mood) : [...prev, mood]);
  };

  return (
    <div className="mt-3">
      <div className="flex flex-wrap gap-2">
        {MOODS.map((mood) => (
          <button
            key={mood.value}
            onClick={() => toggle(mood.value)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
              moods.includes(mood.value)
                ? 'bg-teal-500 text-white'
                : 'bg-white border border-gray-200 text-gray-700 hover:border-teal-400'
            }`}
          >
            {mood.emoji} {mood.label}
          </button>
        ))}
      </div>
      {moods.length > 0 && (
        <button
          className="mt-3 px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors"
          onClick={() => onSelect(moods)}
        >
          Continue with {moods.length} selected →
        </button>
      )}
    </div>
  );
}

function StyleSelector({ onSelect }: { onSelect: (style: string) => void }) {
  return (
    <div className="grid gap-2 mt-3">
      {STYLES.map((style) => (
        <button
          key={style.value}
          onClick={() => onSelect(style.label)}
          className="text-left px-4 py-3 bg-white border border-gray-200 rounded-xl hover:border-teal-400 hover:bg-teal-50 transition-colors"
        >
          <div className="font-medium text-gray-900">{style.label}</div>
          <div className="text-xs text-gray-500">{style.description}</div>
        </button>
      ))}
    </div>
  );
}

function NameSuggestions({ suggestions, onSelect }: { suggestions: { name: string; reasoning: string }[]; onSelect: (name: string) => void }) {
  return (
    <div className="grid gap-2 mt-3">
      {suggestions.map((s, i) => (
        <button
          key={i}
          onClick={() => onSelect(s.name)}
          className="text-left px-4 py-3 bg-white border border-gray-200 rounded-xl hover:border-teal-400 hover:bg-teal-50 transition-colors"
        >
          <div className="font-semibold text-gray-900">{s.name}</div>
          <div className="text-xs text-gray-500">{s.reasoning}</div>
        </button>
      ))}
    </div>
  );
}

function ColorPaletteSelector({ palettes, onSelect }: { palettes: { primary: string; secondary: string; accent: string; background?: string; text?: string; reasoning: string }[]; onSelect: (palette: { primary: string; secondary: string; accent: string; background: string; text: string; reasoning: string }) => void }) {
  return (
    <div className="grid gap-3 mt-3">
      {palettes.map((palette, i) => (
        <button
          key={i}
          onClick={() => onSelect({ ...palette, background: palette.background || '#ffffff', text: palette.text || '#1a1a1a' })}
          className="flex items-center gap-4 px-4 py-3 bg-white border border-gray-200 rounded-xl hover:border-teal-400 transition-colors text-left"
        >
          <div className="flex gap-1">
            {[palette.primary, palette.secondary, palette.accent].map((color, j) => (
              <div key={j} className="w-8 h-8 rounded-full shadow-sm" style={{ backgroundColor: color }} />
            ))}
          </div>
          <div className="flex-1 text-sm text-gray-600">{palette.reasoning}</div>
        </button>
      ))}
    </div>
  );
}

function TaglineSuggestions({ suggestions, onSelect, onSkip }: { suggestions: { tagline: string }[]; onSelect: (tagline: string) => void; onSkip: () => void }) {
  return (
    <div className="grid gap-2 mt-3">
      {suggestions.map((s, i) => (
        <button
          key={i}
          onClick={() => onSelect(s.tagline)}
          className="text-left px-4 py-2 bg-white border border-gray-200 rounded-lg hover:border-teal-400 hover:bg-teal-50 transition-colors"
        >
          "{s.tagline}"
        </button>
      ))}
      <button onClick={onSkip} className="text-sm text-gray-500 hover:text-gray-700 py-2">
        Skip tagline for now
      </button>
    </div>
  );
}

function LogoTypeSelector({ onSelect }: { onSelect: (preferences: WizardState['logoPreferences']) => void }) {
  const [layout, setLayout] = useState<'horizontal' | 'stacked' | 'icon-only'>('horizontal');
  const [iconStyle, setIconStyle] = useState<'abstract' | 'literal' | 'lettermark' | 'emblem'>('abstract');

  return (
    <div className="mt-3 space-y-4">
      <div>
        <p className="text-sm text-gray-500 mb-2">Layout:</p>
        <div className="flex gap-2">
          {[
            { value: 'horizontal', label: '◀ Text + Icon' },
            { value: 'stacked', label: '⬛ Stacked' },
            { value: 'icon-only', label: '⭕ Icon Only' },
          ].map((opt) => (
            <button
              key={opt.value}
              onClick={() => setLayout(opt.value as typeof layout)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                layout === opt.value
                  ? 'bg-teal-500 text-white'
                  : 'bg-white border border-gray-200 text-gray-700 hover:border-teal-400'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
      
      <div>
        <p className="text-sm text-gray-500 mb-2">Icon Style:</p>
        <div className="flex flex-wrap gap-2">
          {[
            { value: 'abstract', label: 'Abstract shapes' },
            { value: 'literal', label: 'Literal imagery' },
            { value: 'lettermark', label: 'Letter-based' },
            { value: 'emblem', label: 'Badge/Emblem' },
          ].map((opt) => (
            <button
              key={opt.value}
              onClick={() => setIconStyle(opt.value as typeof iconStyle)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                iconStyle === opt.value
                  ? 'bg-teal-500 text-white'
                  : 'bg-white border border-gray-200 text-gray-700 hover:border-teal-400'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={() => onSelect({ includeIcon: layout !== 'icon-only', iconStyle, fontStyle: 'modern', layout })}
        className="w-full px-4 py-2 bg-teal-500 text-white rounded-lg font-medium hover:bg-teal-600 transition-colors"
      >
        Continue →
      </button>
    </div>
  );
}
