// Mood utility functions — central source of truth for the Vibe design system

export type MoodType =
  | 'HAPPY'
  | 'CHILL'
  | 'ENERGETIC'
  | 'SAD'
  | 'CREATIVE'
  | 'ANGRY'
  | 'ROMANTIC'
  | 'ADVENTUROUS'
  | 'GRATEFUL'
  | 'ANXIOUS'
  | 'INSPIRED'
  | 'NOSTALGIC';

export interface MoodConfig {
  name: string;
  description: string;
  emoji: string;
  color: string;
  gradient: [string, string];
  bgGradient: string;
  suggestedEmojis: string[];
}

export const MOOD_CONFIG: Record<MoodType, MoodConfig> = {
  HAPPY: {
    name: 'Happy',
    description: 'Feeling joyful and bright',
    emoji: '😊',
    color: '#FFD93D',
    gradient: ['#FFD93D', '#FF8C00'],
    bgGradient: 'linear-gradient(135deg, #FFD93D 0%, #FF8C00 100%)',
    suggestedEmojis: ['😊', '😄', '🥳', '✨', '🌟', '💛', '🎉', '😁'],
  },
  CHILL: {
    name: 'Chill',
    description: 'Relaxed and at ease',
    emoji: '😌',
    color: '#6C63FF',
    gradient: ['#6C63FF', '#3B82F6'],
    bgGradient: 'linear-gradient(135deg, #6C63FF 0%, #3B82F6 100%)',
    suggestedEmojis: ['😌', '🧘', '☁️', '🌊', '💜', '🎧', '🍃', '😎'],
  },
  ENERGETIC: {
    name: 'Energetic',
    description: 'Full of energy and excitement',
    emoji: '⚡',
    color: '#FF6B6B',
    gradient: ['#FF6B6B', '#FF3CAC'],
    bgGradient: 'linear-gradient(135deg, #FF6B6B 0%, #FF3CAC 100%)',
    suggestedEmojis: ['⚡', '🔥', '💪', '🚀', '🎸', '🏃', '💥', '🤩'],
  },
  SAD: {
    name: 'Sad',
    description: 'Feeling down or melancholic',
    emoji: '😢',
    color: '#4A90D9',
    gradient: ['#4A90D9', '#2C3E8F'],
    bgGradient: 'linear-gradient(135deg, #4A90D9 0%, #2C3E8F 100%)',
    suggestedEmojis: ['😢', '😔', '🌧️', '💙', '🥺', '😞', '💧', '🫂'],
  },
  CREATIVE: {
    name: 'Creative',
    description: 'Inspired to create and imagine',
    emoji: '🎨',
    color: '#A855F7',
    gradient: ['#A855F7', '#EC4899'],
    bgGradient: 'linear-gradient(135deg, #A855F7 0%, #EC4899 100%)',
    suggestedEmojis: ['🎨', '✏️', '💡', '🎭', '🎵', '📸', '🌈', '💫'],
  },
  ANGRY: {
    name: 'Angry',
    description: 'Frustrated or fired up',
    emoji: '😤',
    color: '#EF4444',
    gradient: ['#EF4444', '#991B1B'],
    bgGradient: 'linear-gradient(135deg, #EF4444 0%, #991B1B 100%)',
    suggestedEmojis: ['😤', '🔥', '💢', '😠', '⚡', '🤬', '👊', '😡'],
  },
  ROMANTIC: {
    name: 'Romantic',
    description: 'Feeling love and affection',
    emoji: '💕',
    color: '#F472B6',
    gradient: ['#F472B6', '#BE185D'],
    bgGradient: 'linear-gradient(135deg, #F472B6 0%, #BE185D 100%)',
    suggestedEmojis: ['💕', '❤️', '🥰', '💘', '🌹', '😍', '💗', '✨'],
  },
  ADVENTUROUS: {
    name: 'Adventurous',
    description: 'Ready to explore and discover',
    emoji: '🌍',
    color: '#10B981',
    gradient: ['#10B981', '#059669'],
    bgGradient: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
    suggestedEmojis: ['🌍', '🏔️', '🧭', '🚀', '✈️', '🌅', '🗺️', '🏄'],
  },
  GRATEFUL: {
    name: 'Grateful',
    description: 'Thankful and appreciative',
    emoji: '🙏',
    color: '#F59E0B',
    gradient: ['#F59E0B', '#D97706'],
    bgGradient: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
    suggestedEmojis: ['🙏', '💛', '🌻', '😇', '✨', '🤲', '💫', '🌟'],
  },
  ANXIOUS: {
    name: 'Anxious',
    description: 'Feeling uneasy or worried',
    emoji: '😰',
    color: '#8B5CF6',
    gradient: ['#8B5CF6', '#6D28D9'],
    bgGradient: 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)',
    suggestedEmojis: ['😰', '😟', '🌀', '💜', '🫠', '😨', '🌧️', '💭'],
  },
  INSPIRED: {
    name: 'Inspired',
    description: 'Motivated and full of ideas',
    emoji: '💡',
    color: '#14B8A6',
    gradient: ['#14B8A6', '#0891B2'],
    bgGradient: 'linear-gradient(135deg, #14B8A6 0%, #0891B2 100%)',
    suggestedEmojis: ['💡', '🌟', '🚀', '📚', '🔭', '🎯', '⭐', '🧠'],
  },
  NOSTALGIC: {
    name: 'Nostalgic',
    description: 'Reminiscing the good old days',
    emoji: '🕰️',
    color: '#D4A76A',
    gradient: ['#D4A76A', '#92400E'],
    bgGradient: 'linear-gradient(135deg, #D4A76A 0%, #92400E 100%)',
    suggestedEmojis: ['🕰️', '📷', '🎞️', '🌅', '💭', '🏡', '🎶', '📻'],
  },
};

export const MOODS = Object.keys(MOOD_CONFIG) as MoodType[];

export function getMoodConfig(mood: MoodType): MoodConfig {
  return MOOD_CONFIG[mood];
}

export function getMoodColor(mood: MoodType): string {
  return MOOD_CONFIG[mood].color;
}

export function getMoodGradient(mood: MoodType): string {
  return MOOD_CONFIG[mood].bgGradient;
}

export function getMoodEmoji(mood: MoodType): string {
  return MOOD_CONFIG[mood].emoji;
}

export function getMoodName(mood: MoodType): string {
  return MOOD_CONFIG[mood].name;
}

export const REACTION_CONFIG = {
  RESONATE: { emoji: '🫶', label: 'Resonate', description: 'I feel this too' },
  HUG: { emoji: '🤗', label: 'Hug', description: 'Sending a virtual hug' },
  ENERGY: { emoji: '⚡', label: 'Energy', description: 'Sending energy' },
  FIRE: { emoji: '🔥', label: 'Fire', description: 'This vibe is fire' },
} as const;

export type ReactionConfigType = keyof typeof REACTION_CONFIG;

export function getTimeAgo(date: Date | string): string {
  const now = new Date();
  const past = new Date(date);
  const diffMs = now.getTime() - past.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSecs < 60) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return past.toLocaleDateString();
}
