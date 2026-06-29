'use client';

import { useEffect, useState } from 'react';
import { Navigation, MapPin } from 'lucide-react';
import GlassCard from './glass-card';

export default function QiblaCompass() {
  const [heading, setHeading] = useState(0);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [qiblaDirection, setQiblaDirection] = useState(0);

  // Fungsi untuk menghitung arah kiblat
  const calculateQibla = (lat: number, lng: number) => {
    const meccaLat = 21.4225;
    const meccaLng = 39.8262;
    
    const deltaLng = meccaLng - lng;
    const y = Math.sin(deltaLng * Math.PI / 180);
    const x = Math.cos(lat * Math.PI / 180) * Math.tan(meccaLat * Math.PI / 180) - 
              Math.sin(lat * Math.PI / 180) * Math.cos(deltaLng * Math.PI / 180);
    
    let bearing = Math.atan2(y, x) * 180 / Math.PI;
    return (bearing + 360) % 360;
  };

  useEffect(() => {
    // Simulasi compass dan lokasi untuk demo
    // Dalam implementasi nyata, gunakan navigator.geolocation dan DeviceOrientationEvent
    const jakartaLat = -6.2088;
    const jakartaLng = 106.8456;
    
    setLocation({ lat: jakartaLat, lng: jakartaLng });
    setQiblaDirection(calculateQibla(jakartaLat, jakartaLng));
    
    // Simulasi rotasi compass
    const interval = setInterval(() => {
      setHeading(prev => (prev + 1) % 360);
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const qiblaPointer = qiblaDirection - heading;

  return (
    <GlassCard variant="secondary" className="p-6">
      <div className="text-center mb-4">
        <h3 className="text-xl font-bold text-lilac-800 mb-1">Arah Kiblat</h3>
        <p className="text-sm text-lilac-600">
          {location && `${location.lat.toFixed(2)}°, ${location.lng.toFixed(2)}°`}
        </p>
      </div>

      <div className="relative w-48 h-48 mx-auto mb-4">
        {/* Compass Background */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-lilac-100/50 to-pink-100/50 border border-white/30">
          {/* Compass Markings */}
          {[0, 90, 180, 270].map((angle, i) => (
            <div 
              key={angle}
              className="absolute w-0.5 h-6 bg-lilac-600"
              style={{
                top: '10px',
                left: '50%',
                transformOrigin: '0 86px',
                transform: `translateX(-50%) rotate(${angle}deg)`
              }}
            />
          ))}
          
          {/* Cardinal Directions */}
          <div className="absolute top-2 left-1/2 transform -translate-x-1/2 text-xs font-bold text-lilac-700">U</div>
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-xs font-bold text-lilac-700">S</div>
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 text-xs font-bold text-lilac-700">T</div>
          <div className="absolute left-2 top-1/2 transform -translate-y-1/2 text-xs font-bold text-lilac-700">B</div>
        </div>

        {/* North Indicator */}
        <div 
          className="absolute top-4 left-1/2 transform -translate-x-1/2 transition-transform duration-300"
          style={{ transform: `translateX(-50%) rotate(${-heading}deg)` }}
        >
          <Navigation className="w-6 h-6 text-red-500" />
        </div>

        {/* Qibla Direction Pointer */}
        <div 
          className="absolute top-1/2 left-1/2 w-0.5 h-20 bg-gradient-to-t from-green-500 to-green-300 origin-bottom transition-transform duration-300"
          style={{ 
            transform: `translate(-50%, -100%) rotate(${qiblaPointer}deg)`,
          }}
        />

        {/* Center Dot */}
        <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-lilac-600 rounded-full transform -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2">
          <MapPin className="w-4 h-4 text-green-500" />
          <span className="text-sm text-lilac-700">
            Kiblat: {qiblaDirection.toFixed(0)}°
          </span>
        </div>
        <p className="text-xs text-lilac-600">
          Arahkan perangkat ke arah panah hijau
        </p>
      </div>
    </GlassCard>
  );
}