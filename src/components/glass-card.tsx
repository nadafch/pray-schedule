import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'accent';
}

export default function GlassCard({ children, className = '', variant = 'primary' }: GlassCardProps) {
  const baseClasses = "backdrop-blur-md border border-white/20 rounded-2xl shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-[1.02]";
  
  const variants = {
    primary: "bg-gradient-to-br from-lilac-200/30 to-pink-200/30",
    secondary: "bg-gradient-to-br from-lilac-100/20 to-pink-100/20", 
    accent: "bg-gradient-to-br from-lilac-300/40 to-pink-300/40"
  };
  
  return (
    <div className={`${baseClasses} ${variants[variant]} ${className}`}>
      {children}
    </div>
  );
}