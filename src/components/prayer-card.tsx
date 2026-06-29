'use client';

import { Clock, MapPin } from 'lucide-react';
import GlassCard from './glass-card';
import { PrayerTime } from '@/lib/prayer-times';

interface PrayerCardProps {
  prayer: PrayerTime;
  isNext?: boolean;
  timeLeft?: string;
}

export default function PrayerCard({ prayer, isNext = false, timeLeft }: PrayerCardProps) {
  return (
    <GlassCard 
      variant={isNext ? 'accent' : 'primary'} 
      className={`p-4 ${isNext ? 'ring-2 ring-lilac-400/50 animate-pulse' : ''}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className={`font-bold ${isNext ? 'text-lilac-800 text-lg' : 'text-lilac-700'}`}>
              {prayer.name}
            </h3>
            <span className="text-lilac-600/80 text-sm">{prayer.arabic}</span>
          </div>
          
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4 text-lilac-600" />
            <span className={`font-mono ${isNext ? 'text-xl font-bold text-lilac-800' : 'text-lg text-lilac-700'}`}>
              {prayer.time}
            </span>
          </div>
          
          {isNext && timeLeft && (
            <div className="mt-2 flex items-center gap-1">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-lilac-600">Dalam {timeLeft}</span>
            </div>
          )}
        </div>
        
        {isNext && (
          <div className="text-right">
            <div className="text-xs text-lilac-600 uppercase tracking-wide mb-1">
              Selanjutnya
            </div>
            <div className="w-8 h-8 bg-gradient-to-r from-lilac-400 to-pink-400 rounded-full flex items-center justify-center">
              <MapPin className="w-4 h-4 text-white" />
            </div>
          </div>
        )}
      </div>
    </GlassCard>
  );
}