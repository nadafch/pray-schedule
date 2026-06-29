'use client';

import { useEffect, useState } from 'react';
import { MapPin, Clock, Moon, Sun } from 'lucide-react';
import GlassCard from '@/components/glass-card';
import PrayerCard from '@/components/prayer-card';
import QiblaCompass from '@/components/qibla-compass';
import { getPrayerTimes, getNextPrayer, getCurrentPrayerStatus, PrayerTimes } from '@/lib/prayer-times';

export default function Home() {
  const [prayerTimes, setPrayerTimes] = useState<PrayerTimes | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    // Update current time every minute
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    // Get location (simplified for demo)
    const jakartaCoords = { lat: -6.2088, lng: 106.8456 };
    setLocation(jakartaCoords);
    setPrayerTimes(getPrayerTimes(jakartaCoords.lat, jakartaCoords.lng));

    return () => clearInterval(timer);
  }, []);

  if (!prayerTimes) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <GlassCard className="p-8">
          <div className="animate-pulse text-center">
            <Clock className="w-8 h-8 mx-auto mb-4 text-lilac-600" />
            <p className="text-lilac-700">Memuat jadwal solat...</p>
          </div>
        </GlassCard>
      </div>
    );
  }

  const nextPrayer = getNextPrayer(prayerTimes.prayers);
  const currentStatus = getCurrentPrayerStatus(prayerTimes.prayers);

  return (
    <div className="min-h-screen p-4 space-y-6">
      {/* Header */}
      <GlassCard variant="accent" className="p-6 text-center">
        <div className="flex items-center justify-center gap-3 mb-2">
          <Moon className="w-8 h-8 text-lilac-600" />
          <h1 className="text-3xl font-bold bg-gradient-to-r from-lilac-700 to-pink-600 bg-clip-text text-transparent">
            Jadwal Solat
          </h1>
          <Sun className="w-8 h-8 text-pink-500" />
        </div>
        
        <div className="space-y-1">
          <p className="text-lilac-700 font-medium">{prayerTimes.date}</p>
          <p className="text-lilac-600 text-sm">{prayerTimes.hijriDate}</p>
          
          <div className="flex items-center justify-center gap-2 mt-3">
            <MapPin className="w-4 h-4 text-lilac-600" />
            <span className="text-sm text-lilac-600">{prayerTimes.location}</span>
          </div>
        </div>

        {/* Current Time & Status */}
        <div className="mt-4 p-3 bg-white/20 rounded-xl">
          <div className="text-2xl font-mono font-bold text-lilac-800">
            {currentTime.toLocaleTimeString('id-ID', { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </div>
          <div className="text-sm text-lilac-600 mt-1">
            {currentStatus}
          </div>
        </div>
      </GlassCard>

      {/* Next Prayer Highlight */}
      {nextPrayer && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-lilac-700 mb-3 flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Solat Selanjutnya
          </h2>
          <PrayerCard 
            prayer={nextPrayer.prayer} 
            isNext={true} 
            timeLeft={nextPrayer.timeLeft}
          />
        </div>
      )}

      {/* All Prayer Times */}
      <div>
        <h2 className="text-lg font-semibold text-lilac-700 mb-3">
          Semua Jadwal Hari Ini
        </h2>
        <div className="grid gap-3">
          {prayerTimes.prayers.map((prayer, index) => (
            <PrayerCard 
              key={index} 
              prayer={prayer}
              isNext={nextPrayer?.prayer.name === prayer.name}
              timeLeft={nextPrayer?.prayer.name === prayer.name ? nextPrayer.timeLeft : undefined}
            />
          ))}
        </div>
      </div>

      {/* Qibla Compass */}
      <div>
        <h2 className="text-lg font-semibold text-lilac-700 mb-3 flex items-center gap-2">
          <MapPin className="w-5 h-5" />
          Kompas Kiblat
        </h2>
        <QiblaCompass />
      </div>

      {/* Footer */}
      <GlassCard variant="secondary" className="p-4 text-center">
        <p className="text-sm text-lilac-600">
          Dibuat dengan ❤️ untuk memudahkan ibadah
        </p>
        <p className="text-xs text-lilac-500 mt-1">
          Jadwal berdasarkan lokasi: {prayerTimes.location}
        </p>
      </GlassCard>
    </div>
  );
}