// LogoForge Types

export interface WizardState {
  step: number;
  businessName: string;
  industry: string;
  description: string;
  targetAudience: string;
  mood: string[];
  style: string;
  colors: ColorPalette | null;
  tagline: string;
  logoPreferences: LogoPreferences;
}

export interface ColorPalette {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  reasoning: string;
}

export interface LogoPreferences {
  includeIcon: boolean;
  iconStyle: 'abstract' | 'literal' | 'lettermark' | 'emblem';
  fontStyle: 'modern' | 'classic' | 'playful' | 'bold' | 'elegant';
  layout: 'horizontal' | 'stacked' | 'icon-only';
}

export interface NameSuggestion {
  name: string;
  available: boolean;
  reasoning: string;
}

export interface TaglineSuggestion {
  tagline: string;
  tone: string;
}

export interface ColorSuggestion {
  palette: ColorPalette;
  psychology: string;
  industryFit: string;
}

export interface LogoConcept {
  id: string;
  svg: string;
  description: string;
  style: string;
}

export interface Message {
  id: string;
  role: 'assistant' | 'user';
  content: string;
  options?: MessageOption[];
  input?: InputConfig;
}

export interface MessageOption {
  label: string;
  value: string;
  icon?: string;
}

export interface InputConfig {
  type: 'text' | 'textarea' | 'select' | 'multi-select';
  placeholder?: string;
  options?: MessageOption[];
}

// Industry categories for suggestions
export const INDUSTRIES = [
  'Technology',
  'Healthcare',
  'Finance',
  'Education',
  'Food & Beverage',
  'Retail',
  'Real Estate',
  'Creative & Design',
  'Fitness & Wellness',
  'Travel & Hospitality',
  'Legal',
  'Construction',
  'Automotive',
  'Entertainment',
  'Non-Profit',
  'Other'
] as const;

export const MOODS = [
  { value: 'professional', label: 'Professional', emoji: '👔' },
  { value: 'friendly', label: 'Friendly', emoji: '😊' },
  { value: 'innovative', label: 'Innovative', emoji: '💡' },
  { value: 'luxurious', label: 'Luxurious', emoji: '✨' },
  { value: 'playful', label: 'Playful', emoji: '🎨' },
  { value: 'trustworthy', label: 'Trustworthy', emoji: '🤝' },
  { value: 'bold', label: 'Bold', emoji: '⚡' },
  { value: 'minimalist', label: 'Minimalist', emoji: '◯' },
  { value: 'eco-friendly', label: 'Eco-Friendly', emoji: '🌱' },
  { value: 'vintage', label: 'Vintage', emoji: '📻' },
] as const;

export const STYLES = [
  { value: 'modern', label: 'Modern & Clean', description: 'Sleek, minimal, contemporary' },
  { value: 'classic', label: 'Classic & Timeless', description: 'Traditional, established, trustworthy' },
  { value: 'playful', label: 'Playful & Fun', description: 'Energetic, creative, approachable' },
  { value: 'bold', label: 'Bold & Impactful', description: 'Strong, memorable, confident' },
  { value: 'elegant', label: 'Elegant & Sophisticated', description: 'Refined, premium, luxurious' },
  { value: 'geometric', label: 'Geometric & Abstract', description: 'Shapes, patterns, artistic' },
] as const;
