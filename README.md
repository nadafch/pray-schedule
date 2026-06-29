# 🕌 Jadwal Solat - Prayer Times App

Aplikasi jadwal solat dengan desain glassmorphism yang indah menggunakan Next.js dan Tailwind CSS. Mendukung konversi ke aplikasi mobile menggunakan Capacitor.

## ✨ Fitur Utama

- **🌅 Jadwal Solat Otomatis**: Menampilkan waktu shalat 5 waktu dengan akurat
- **🧭 Kompas Kiblat**: Penunjuk arah kiblat dengan compass interaktif
- **⏰ Countdown Timer**: Hitungan mundur ke waktu shalat berikutnya
- **💎 Glassmorphism UI**: Desain modern dengan efek glass blur
- **🎨 Tema Lilac-Pink**: Pallet warna pastel yang menenangkan
- **📱 Mobile Ready**: Responsive design dan support PWA
- **🔄 Real-time Updates**: Update otomatis setiap menit

## 🎨 Desain & Styling

### Glassmorphism Components
- **Glass Card**: Komponen kartu dengan efek blur dan transparansi
- **Gradient Background**: Animasi background dengan warna lilac dan pink
- **Floating Effects**: Animasi hover dan float yang smooth
- **Responsive Layout**: Optimized untuk desktop dan mobile

### Color Palette
- **Lilac**: `#9c72ff` sampai `#5b21b6` (berbagai tingkat)
- **Pink**: `#f06262` sampai `#742a2a` (berbagai tingkat)  
- **Background**: Gradient dari lilac ke pink pastel

## 🚀 Installation & Setup

### Prerequisites
- Node.js 20+ (untuk Capacitor mobile features)
- npm atau yarn

### Web Development
```bash
# Clone dan install dependencies
npm install

# Development server
npm run dev

# Build for production
npm run build
```

### Mobile App (Android/iOS)

```bash
# Build untuk Android
npm run build:mobile

# Build untuk iOS  
npm run build:ios
```

**Note**: Untuk mobile build, diperlukan:
- Android Studio (untuk Android)
- Xcode (untuk iOS, Mac only)
- Node.js 22+ (requirement dari Capacitor CLI)

## 🔧 Tech Stack

### Frontend
- **Next.js 16.2.9**: React framework dengan static export
- **React 19.2.4**: UI library  
- **TypeScript**: Type safety
- **Tailwind CSS 4**: Styling dan responsive design

### Mobile
- **Capacitor 8.4.1**: Web-to-mobile converter
- **Android/iOS**: Native mobile platforms

### Icons & UI
- **Lucide React**: Modern icon pack
- **Custom Components**: Glassmorphism components

## 📱 Mobile Features

### PWA Support
- Service worker ready
- Offline capability
- Add to homescreen
- App-like experience

### Native Mobile
Dengan Capacitor, aplikasi mendukung:
- Native notifications untuk reminder shalat
- Device orientation untuk compass
- Geolocation untuk lokasi akurat
- Native navigation dan splash screen

## 🗂️ Project Structure

```
jadwal-solat/
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── layout.tsx    # Root layout dengan metadata
│   │   ├── page.tsx      # Main prayer times page
│   │   └── globals.css   # Global styles & animations
│   ├── components/       # Reusable components
│   │   ├── glass-card.tsx      # Glassmorphism card component
│   │   ├── prayer-card.tsx     # Prayer time display card  
│   │   └── qibla-compass.tsx   # Interactive Qibla compass
│   └── lib/
│       └── prayer-times.ts     # Prayer calculations & utils
├── public/              # Static assets & PWA files
├── capacitor.config.ts  # Mobile app configuration
└── tailwind.config.ts   # Tailwind customization
```

## 🎯 Key Components

### GlassCard
Komponen utama dengan efek glassmorphism:
```tsx
<GlassCard variant="primary|secondary|accent">
  {children}
</GlassCard>
```

### PrayerCard  
Menampilkan waktu shalat individual:
```tsx
<PrayerCard 
  prayer={prayerData} 
  isNext={boolean}
  timeLeft="2j 30m" 
/>
```

### QiblaCompass
Kompas kiblat interaktif:
```tsx
<QiblaCompass />
```

## 🔮 Future Enhancements

- [ ] **API Integration**: Koneksi dengan Islamic API untuk data akurat
- [ ] **Notifications**: Push notification untuk waktu shalat
- [ ] **Location Services**: Auto-detect lokasi user
- [ ] **Multiple Cities**: Support untuk berbagai kota
- [ ] **Hijri Calendar**: Kalender hijriah terintegrasi
- [ ] **Dark Mode**: Mode gelap dengan tema berbeda
- [ ] **Suara Azan**: Audio azan untuk setiap waktu shalat
- [ ] **Doa-doa**: Koleksi doa harian

## 📄 License

MIT License - feel free to use for personal or commercial projects.

---

**Dibuat dengan ❤️ untuk memudahkan ibadah umat Muslim**