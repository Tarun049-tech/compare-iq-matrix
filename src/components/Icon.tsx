import React from 'react';
import * as Lucide from 'lucide-react';

interface CategoryIconProps {
  name: string;
  className?: string;
  size?: number;
  key?: any;
}

export function CategoryIcon({ name, className = '', size = 20 }: CategoryIconProps) {
  // Map icons statically to prevent bundler tree-shaking issues or missing references
  const iconMap: { [key: string]: React.ComponentType<{ className?: string; size?: number }> } = {
    Smartphone: Lucide.Smartphone,
    Laptop: Lucide.Laptop,
    Tv: Lucide.Tv,
    Headphones: Lucide.Headphones,
    Camera: Lucide.Camera,
    Gamepad2: Lucide.Gamepad2,
    Container: Lucide.Wine, // fallback to premium wine or refrigerator look alike
    ChefHat: Lucide.ChefHat,
    Shirt: Lucide.Shirt,
    Sparkles: Lucide.Sparkles,
    Dumbbell: Lucide.Dumbbell,
    Car: Lucide.Car,
    BookOpen: Lucide.BookOpen,
    Baby: Lucide.Baby,
    Sofa: Lucide.Sofa,
    HeartPulse: Lucide.HeartPulse,
    Cat: Lucide.Cat,
    Wrench: Lucide.Wrench,
    Search: Lucide.Search,
    X: Lucide.X,
    Check: Lucide.Check,
    Plus: Lucide.Plus,
    Shuffle: Lucide.Shuffle,
    Star: Lucide.Star,
    Sparkle: Lucide.Sparkle,
    ArrowUpRight: Lucide.ArrowUpRight,
    ArrowRight: Lucide.ArrowRight,
    SlidersHorizontal: Lucide.SlidersHorizontal,
    TrendingUp: Lucide.TrendingUp,
    CheckCircle2: Lucide.CheckCircle2,
    XCircle: Lucide.XCircle,
    Info: Lucide.Info,
    Share2: Lucide.Share2,
    Copy: Lucide.Copy,
    Download: Lucide.Download,
    Eye: Lucide.Eye,
    EyeOff: Lucide.EyeOff,
    Trash2: Lucide.Trash2,
    Moon: Lucide.Moon,
    Sun: Lucide.Sun,
    ThumbsUp: Lucide.ThumbsUp,
    SparklesIcon: Lucide.Sparkles,
  };

  const IconComponent = iconMap[name];
  if (!IconComponent) {
    // Return a default star icon if not found
    return <Lucide.HelpCircle className={className} size={size} />;
  }

  return <IconComponent className={className} size={size} />;
}
