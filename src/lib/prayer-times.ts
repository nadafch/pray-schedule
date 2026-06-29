export interface PrayerTime {
  name: string;
  time: string;
  arabic: string;
}

export interface PrayerTimes {
  date: string;
  hijriDate: string;
  location: string;
  prayers: PrayerTime[];
}

// Simulasi data jadwal solat - dalam implementasi nyata, bisa menggunakan API
export function getPrayerTimes(lat?: number, lng?: number): PrayerTimes {
  const now = new Date();
  const today = now.toLocaleDateString('id-ID', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  
  // Hijri date approximation
  const hijriDate = "15 Dzulhijjah 1445 H";
  
  return {
    date: today,
    hijriDate,
    location: lat && lng ? `${lat.toFixed(2)}, ${lng.toFixed(2)}` : "Jakarta, Indonesia",
    prayers: [
      { name: "Subuh", time: "04:32", arabic: "الفجر" },
      { name: "Dzuhur", time: "11:58", arabic: "الظهر" },
      { name: "Ashar", time: "15:18", arabic: "العصر" },
      { name: "Maghrib", time: "17:52", arabic: "المغرب" },
      { name: "Isya", time: "19:05", arabic: "العشاء" }
    ]
  };
}

export function getNextPrayer(prayerTimes: PrayerTime[]): { prayer: PrayerTime; timeLeft: string } | null {
  const now = new Date();
  const currentTime = now.getHours() * 60 + now.getMinutes();
  
  for (const prayer of prayerTimes) {
    const [hours, minutes] = prayer.time.split(':').map(Number);
    const prayerTime = hours * 60 + minutes;
    
    if (prayerTime > currentTime) {
      const diff = prayerTime - currentTime;
      const hoursLeft = Math.floor(diff / 60);
      const minutesLeft = diff % 60;
      
      return {
        prayer,
        timeLeft: `${hoursLeft}j ${minutesLeft}m`
      };
    }
  }
  
  // Jika sudah lewat semua, berarti besok Subuh
  const subuh = prayerTimes[0];
  const hoursLeft = 24 - now.getHours() + 4; // Asumsi Subuh jam 4
  return {
    prayer: subuh,
    timeLeft: `${hoursLeft}j ${60 - now.getMinutes()}m`
  };
}

export function getCurrentPrayerStatus(prayerTimes: PrayerTime[]): string {
  const now = new Date();
  const currentTime = now.getHours() * 60 + now.getMinutes();
  
  const times = prayerTimes.map(p => {
    const [hours, minutes] = p.time.split(':').map(Number);
    return { name: p.name, time: hours * 60 + minutes };
  });
  
  for (let i = 0; i < times.length; i++) {
    if (currentTime < times[i].time) {
      if (i === 0) return "Sebelum Subuh";
      return `Setelah ${times[i - 1].name}`;
    }
  }
  
  return `Setelah ${times[times.length - 1].name}`;
}