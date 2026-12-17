import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

const DB_FILE = path.join(__dirname, 'database.json');

// Default initial database structure
const initialData = {
  services: [
    {
      id: 'wedding',
      name: 'Wedding Photography',
      shortDesc: 'Dokumentasi pernikahan dengan hasil elegan, emosional, dan sinematik.',
      description: 'Menangkap setiap detail sakral dan momen emosional hari pernikahan Anda dengan sentuhan editorial modern dan tata cahaya artistik.',
      coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200',
      startingPrice: 'Rp 4.500.000',
      features: ['Full Day Coverage', 'Cinematic Highlight', 'Online Digital Gallery', 'Custom Leather Album']
    },
    {
      id: 'prewedding',
      name: 'Prewedding Photography',
      shortDesc: 'Sesi foto pasangan dengan konsep cinematic, urban, dan artistic.',
      description: 'Sesi pemotretan prewedding eksklusif yang dirancang khusus untuk merefleksikan kisah cinta dan karakter unik Anda di lokasi ikonik.',
      coverImage: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=1200',
      startingPrice: 'Rp 2.800.000',
      features: ['Multiple Outfit Changes', 'Art Direction & Styling', 'Drone Support', 'Retouched High-Res Files']
    },
    {
      id: 'event',
      name: 'Event Photography',
      shortDesc: 'Dokumentasi seminar, konser, gathering, dan acara perusahaan.',
      description: 'Liputan profesional untuk berbagai event skala kecil hingga internasional dengan hasil cepat dan tangkapan momen yang akurat.',
      coverImage: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1200',
      startingPrice: 'Rp 1.500.000',
      features: ['Fast Delivery Option', 'Multi-camera Setup', 'Professional Lighting', 'Live Feed Ready']
    },
    {
      id: 'videography',
      name: 'Cinematic Videography',
      shortDesc: 'Video cinematic beresolusi 4K untuk personal maupun commercial.',
      description: 'Produksi video cerita berkelas film dengan color grading profesional, audio design, dan narasi yang kuat.',
      coverImage: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=1200',
      startingPrice: 'Rp 3.500.000',
      features: ['4K Ultra HD Recording', 'Professional Audio Gear', 'Color Grading', 'Teaser & Full Movie']
    },
    {
      id: 'drone',
      name: 'Drone Photography & FPV',
      shortDesc: 'Dokumentasi aerial spektakuler menggunakan drone profesional.',
      description: 'Sudut pandang udara yang menakjubkan untuk memperluas skala visual proyek, wedding outdoor, atau dokumentasi properti.',
      coverImage: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=1200',
      startingPrice: 'Rp 1.200.000',
      features: ['Licensed Pilot', '4K 60fps Aerial Footage', 'Panoramic Stitching', 'Safety Insured']
    },
    {
      id: 'commercial',
      name: 'Commercial & Brand Production',
      shortDesc: 'Foto produk, brand fashion, komersial, dan promosi bisnis.',
      description: 'Meningkatkan nilai brand Anda melalui visual komersial yang tajam, estetik, dan dirancang khusus untuk konversi.',
      coverImage: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=1200',
      startingPrice: 'Rp 3.000.000',
      features: ['Commercial Licensing', 'Studio & On-Location', 'Product Styling', 'High-End Retouching']
    }
  ],
  packages: [
    {
      id: 'pkg-basic',
      name: 'PACKAGE BASIC',
      price: 'Rp 2.500.000',
      badge: '',
      popular: false,
      items: [
        '1 Professional Photographer',
        '2 Hours Intensive Session',
        'All Edited High-Res Photos',
        'Private Digital Cloud Gallery',
        '3 Days Fast Delivery'
      ]
    },
    {
      id: 'pkg-premium',
      name: 'PACKAGE PREMIUM',
      price: 'Rp 5.500.000',
      badge: 'POPULAR',
      popular: true,
      items: [
        '1 Professional Photographer',
        '1 Cinematic Videographer',
        '4 Hours Extended Session',
        'Professional Skin & Color Retouching',
        'Cinematic Highlight Video (1-2 Min)',
        'Private Digital Cloud Gallery',
        'Printed Photo Album (20x30 cm)'
      ]
    },
    {
      id: 'pkg-exclusive',
      name: 'PACKAGE EXCLUSIVE',
      price: 'Rp 9.800.000',
      badge: 'BEST VALUE',
      popular: false,
      items: [
        '2 Expert Photographers',
        '2 Expert Videographers',
        'Drone Aerial Documentation',
        'Cinematic Feature Film (3-5 Min)',
        'Same Day Edit Teaser Available',
        'Premium Leather Photo Album',
        'Full Digital Documentation on USB',
        'Unlimited Consultation & Styling'
      ]
    }
  ],
  gallery: [
    {
      id: 'gal-1',
      title: 'Eternal Vows in Dusk',
      category: 'Wedding',
      image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=1000',
      client: 'Rangga & Dian'
    },
    {
      id: 'gal-2',
      title: 'Urban Romance in Malang',
      category: 'Prewedding',
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1000',
      client: 'Aditya & Sinta'
    },
    {
      id: 'gal-3',
      title: 'Neon Street Soul',
      category: 'Couple',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1000',
      client: 'Bima & Kanya'
    },
    {
      id: 'gal-4',
      title: 'Summit Echoes Music Festival',
      category: 'Event',
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1000',
      client: 'Soundscape Asia'
    },
    {
      id: 'gal-5',
      title: 'Streetwear Cyberpunk Lookbook',
      category: 'Commercial',
      image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=1000',
      client: 'Vortex Apparel'
    },
    {
      id: 'gal-6',
      title: 'Cinematic Mountain Escape',
      category: 'Cinematic',
      image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=1000',
      client: 'Reyhan & Nabila'
    },
    {
      id: 'gal-7',
      title: 'Mount Bromo Aerial Majesty',
      category: 'Drone',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1000',
      client: 'Tourism East Java'
    },
    {
      id: 'gal-8',
      title: 'Intimate Candlelight Reception',
      category: 'Wedding',
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=1000',
      client: 'Kevin & Natasha'
    }
  ],
  team: [
    {
      id: 't-1',
      name: 'Alexandrio Varian',
      role: 'Founder & Creative Director',
      bio: 'Award-winning visual storyteller with 10+ years shaping modern cinematic aesthetics across Indonesia.',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800',
      instagram: 'https://instagram.com/alexandrio.acaravia'
    },
    {
      id: 't-2',
      name: 'Nadira Paramita',
      role: 'Lead Wedding Photographer',
      bio: 'Specialist in capturing raw, unscripted human emotions and timeless wedding elegance.',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=800',
      instagram: 'https://instagram.com/nadira.acaravia'
    },
    {
      id: 't-3',
      name: 'Daffa Pratama',
      role: 'Professional Videographer',
      bio: 'Master of cinematic motion, lighting dynamics, and immersive storytelling.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800',
      instagram: 'https://instagram.com/daffa.acaravia'
    },
    {
      id: 't-4',
      name: 'Rian Kusuma',
      role: 'Drone Operator & FPV Pilot',
      bio: 'Certified aerial cinematographer capturing gravity-defying perspectives and sweeping landscapes.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800',
      instagram: 'https://instagram.com/rian.drone'
    },
    {
      id: 't-5',
      name: 'Salsa Bella',
      role: 'Senior Photo Editor & Colorist',
      bio: 'Crafting signature dark urban editorial color grades and pristine skin tones.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=800',
      instagram: 'https://instagram.com/salsa.grade'
    },
    {
      id: 't-6',
      name: 'Zaki Mahendra',
      role: 'Creative Assistant & Lighting',
      bio: 'The backbone of studio lighting setups and seamless on-location production flow.',
      image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=800',
      instagram: 'https://instagram.com/zaki.acaravia'
    }
  ],
  bookings: [
    {
      id: 'ACV-20261217-00192',
      clientName: 'Reza Rahardian',
      whatsapp: '+6281298765432',
      email: 'reza@gmail.com',
      service: 'Wedding Photography',
      packageName: 'PACKAGE PREMIUM',
      date: '2026-12-25',
      time: '08:00',
      location: 'Grand Mercure Malang',
      status: 'Confirmed',
      totalPrice: 'Rp 5.500.000',
      notes: 'Harap hadir tepat waktu di venue.',
      createdAt: new Date().toISOString()
    },
    {
      id: 'ACV-20261218-00431',
      clientName: 'Putri Marino',
      whatsapp: '+6281355443322',
      email: 'putri@yahoo.com',
      service: 'Prewedding Photography',
      packageName: 'PACKAGE EXCLUSIVE',
      date: '2026-12-28',
      time: '15:00',
      location: 'Coban Rondo, Malang',
      status: 'Pending',
      totalPrice: 'Rp 9.800.000',
      notes: 'Konsep misty forest & fog.',
      createdAt: new Date().toISOString()
    }
  ],
  messages: [
    {
      id: 'msg-1',
      name: 'Tegar Saputra',
      email: 'tegar@gmail.com',
      whatsapp: '+6281122334455',
      service: 'Commercial & Brand Production',
      date: '2027-01-05',
      location: 'Café Malang',
      message: 'Halo, saya ingin menanyakan ketersediaan tim untuk opening cafe kami bulan depan.',
      createdAt: new Date().toISOString()
    }
  ],
  settings: {
    whatsappNumber: '+6281234567890',
    officeAddress: 'Jl. Soekarno Hatta No. 42, Lowokwaru, Malang Kota, Jawa Timur 65141',
    email: 'hello@acaravia.com',
    instagram: '@acaravia.visual',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3951.4423456!2d112.616!3d-7.942!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwNTUnMzEuMiJTIDExMsKwMzYnNTcuNiJF!5e0!3m2!1sen!2sid!4v1234567890'
  }
};

function loadDb() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const data = fs.readFileSync(DB_FILE, 'utf-8');
      return JSON.parse(data);
    }
  } catch (e) {
    console.error('Error loading db:', e);
  }
  saveDb(initialData);
  return initialData;
}

function saveDb(data: any) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (e) {
    console.error('Error saving db:', e);
  }
}

// API Routes
app.get('/api/data', (req, res) => {
  const db = loadDb();
  res.json(db);
});

// Bookings CRUD
app.post('/api/bookings', (req, res) => {
  const db = loadDb();
  const newBooking = req.body;
  
  // Check schedule conflict
  const conflict = db.bookings.find((b: any) => b.date === newBooking.date && b.status !== 'Cancelled' && b.status !== 'Completed');
  if (conflict && newBooking.checkConflictOnly) {
    return res.json({ conflict: true, existingBooking: conflict });
  }

  db.bookings.unshift(newBooking);
  saveDb(db);
  res.json({ success: true, booking: newBooking });
});

app.patch('/api/bookings/:id', (req, res) => {
  const db = loadDb();
  const { id } = req.params;
  const { status } = req.body;
  const booking = db.bookings.find((b: any) => b.id === id);
  if (booking) {
    booking.status = status;
    saveDb(db);
    return res.json({ success: true, booking });
  }
  res.status(404).json({ error: 'Booking not found' });
});

app.delete('/api/bookings/:id', (req, res) => {
  const db = loadDb();
  const { id } = req.params;
  db.bookings = db.bookings.filter((b: any) => b.id !== id);
  saveDb(db);
  res.json({ success: true });
});

// Messages
app.post('/api/messages', (req, res) => {
  const db = loadDb();
  const msg = { id: 'msg-' + Date.now(), ...req.body, createdAt: new Date().toISOString() };
  db.messages.unshift(msg);
  saveDb(db);
  res.json({ success: true, message: msg });
});

app.delete('/api/messages/:id', (req, res) => {
  const db = loadDb();
  const { id } = req.params;
  db.messages = db.messages.filter((m: any) => m.id !== id);
  saveDb(db);
  res.json({ success: true });
});

// Admin updates (services, packages, gallery, team, settings)
app.put('/api/settings', (req, res) => {
  const db = loadDb();
  db.settings = { ...db.settings, ...req.body };
  saveDb(db);
  res.json({ success: true, settings: db.settings });
});

app.post('/api/gallery', (req, res) => {
  const db = loadDb();
  const item = { id: 'gal-' + Date.now(), ...req.body };
  db.gallery.unshift(item);
  saveDb(db);
  res.json({ success: true, item });
});

app.delete('/api/gallery/:id', (req, res) => {
  const db = loadDb();
  const { id } = req.params;
  db.gallery = db.gallery.filter((g: any) => g.id !== id);
  saveDb(db);
  res.json({ success: true });
});

app.post('/api/team', (req, res) => {
  const db = loadDb();
  const member = { id: 't-' + Date.now(), ...req.body };
  db.team.push(member);
  saveDb(db);
  res.json({ success: true, member });
});

app.delete('/api/team/:id', (req, res) => {
  const db = loadDb();
  const { id } = req.params;
  db.team = db.team.filter((t: any) => t.id !== id);
  saveDb(db);
  res.json({ success: true });
});

app.put('/api/packages/:id', (req, res) => {
  const db = loadDb();
  const { id } = req.params;
  const idx = db.packages.findIndex((p: any) => p.id === id);
  if (idx !== -1) {
    db.packages[idx] = { ...db.packages[idx], ...req.body };
    saveDb(db);
    return res.json({ success: true, package: db.packages[idx] });
  }
  res.status(404).json({ error: 'Package not found' });
});

app.put('/api/services/:id', (req, res) => {
  const db = loadDb();
  const { id } = req.params;
  const idx = db.services.findIndex((s: any) => s.id === id);
  if (idx !== -1) {
    db.services[idx] = { ...db.services[idx], ...req.body };
    saveDb(db);
    return res.json({ success: true, service: db.services[idx] });
  }
  res.status(404).json({ error: 'Service not found' });
});

// Vite middleware setup in development
import { createServer as createViteServer } from 'vite';

async function startServer() {
  const vite = await createViteServer({
    server: { middlewareMode: true, hmr: false }
  });

  app.use(vite.middlewares);

  const PORT = 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ACARAVIA server running on http://localhost:${PORT}`);
  });
}

startServer();
