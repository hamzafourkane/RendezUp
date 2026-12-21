if (!process.argv.includes('--reset-demo') || process.env.NODE_ENV === 'production') {
  console.error('Refusing to clear data. Use npm run seed -- --reset-demo on a disposable development database.');
  process.exit(1);
}

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

// Models
const User = require('../models/User');
const Service = require('../models/Service');
const Appointment = require('../models/Appointment');

dotenv.config();

const seedData = async () => {
  try {
    if (process.env.NODE_ENV === 'production' || !/^mongodb:\/\/(localhost|127\.0\.0\.1)(:\d+)?\/rendezup_demo$/.test(process.env.MONGO_URI || '')) {
      throw new Error('Seeding requires a local rendezup_demo database in development.');
    }
    console.log('[Seed] Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('[Seed] Connected.');

    // Clear existing data
    console.log('[Seed] Cleaning old records...');
    await Appointment.deleteMany({});
    await Service.deleteMany({});
    await User.deleteMany({});

    // 1. Create Users
    console.log('[Seed] Inserting users...');
    const hashedPassword = await bcrypt.hash('password123', 10);

    const users = await User.insertMany([
      {
        name: 'Hamza Fourkane (Admin)',
        email: 'admin@rendezup.com',
        password: hashedPassword,
        role: 'admin',
        phone: '+212 600-000001',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
        speciality: 'System Administrator',
        bio: 'Lead Administrator of RendezUp platform.',
      },
      {
        name: 'Dr. Sarah Alami',
        email: 'sarah.alami@rendezup.com',
        password: hashedPassword,
        role: 'provider',
        phone: '+212 600-000002',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
        speciality: 'Business Consultant & Strategy',
        bio: 'Senior corporate consultant with 10+ years experience.',
      },
      {
        name: 'Karim Bennani',
        email: 'karim.bennani@rendezup.com',
        password: hashedPassword,
        role: 'provider',
        phone: '+212 600-000003',
        avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150',
        speciality: 'Full-Stack Solutions Architect',
        bio: 'Cloud and digital transformation advisor.',
      },
      {
        name: 'Amine El Fassi',
        email: 'amine@client.com',
        password: hashedPassword,
        role: 'client',
        phone: '+212 600-000004',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      },
      {
        name: 'Leila Mansouri',
        email: 'leila@client.com',
        password: hashedPassword,
        role: 'client',
        phone: '+212 600-000005',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      },
      {
        name: 'Youssef Tazi',
        email: 'youssef@client.com',
        password: hashedPassword,
        role: 'client',
        phone: '+212 600-000006',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
      },
    ]);

    const [admin, provider1, provider2, client1, client2, client3] = users;

    // 2. Create Services
    console.log('[Seed] Inserting services...');
    const services = await Service.insertMany([
      {
        name: 'Strategic Business Audit',
        description: 'Comprehensive business model and workflow evaluation.',
        category: 'Consultation',
        duration: 60,
        price: 800,
        provider: provider1._id,
      },
      {
        name: 'Startup Advisory Session',
        description: '1-on-1 coaching for startup scaling and fundraising.',
        category: 'Coaching',
        duration: 45,
        price: 500,
        provider: provider1._id,
      },
      {
        name: 'Cloud & System Architecture Review',
        description: 'Technical deep-dive on scalability, security, and cloud setup.',
        category: 'Technical',
        duration: 90,
        price: 1200,
        provider: provider2._id,
      },
      {
        name: 'Code Review & Performance Audit',
        description: 'Full audit of existing repositories and bottleneck profiling.',
        category: 'Technical',
        duration: 60,
        price: 750,
        provider: provider2._id,
      },
      {
        name: 'Introductory Discovery Call',
        description: 'Quick 30-minute orientation and requirements gathering.',
        category: 'General',
        duration: 30,
        price: 200,
        provider: provider1._id,
      },
    ]);

    // 3. Create Sample Appointments
    console.log('[Seed] Inserting appointments...');
    const today = new Date();
    const getDate = (offsetDays) => {
      const d = new Date(today);
      d.setDate(d.getDate() + offsetDays);
      return d;
    };

    await Appointment.insertMany([
      {
        client: client1._id,
        provider: provider1._id,
        service: services[0]._id,
        date: getDate(-3),
        timeSlot: '10:00 AM',
        status: 'COMPLETED',
        meetingType: 'Online',
        location: 'Google Meet',
        notes: 'Strategic planning session successfully concluded.',
        price: services[0].price,
      },
      {
        client: client2._id,
        provider: provider2._id,
        service: services[2]._id,
        date: getDate(-2),
        timeSlot: '02:30 PM',
        status: 'COMPLETED',
        meetingType: 'In-Person',
        location: 'Casablanca Tech Hub, Room B',
        notes: 'Reviewed AWS microservices architecture.',
        price: services[2].price,
      },
      {
        client: client3._id,
        provider: provider1._id,
        service: services[1]._id,
        date: getDate(-1),
        timeSlot: '11:00 AM',
        status: 'COMPLETED',
        meetingType: 'Online',
        location: 'Zoom',
        price: services[1].price,
      },
      {
        client: client1._id,
        provider: provider2._id,
        service: services[3]._id,
        date: getDate(0),
        timeSlot: '09:30 AM',
        status: 'CONFIRMED',
        meetingType: 'Online',
        location: 'Microsoft Teams',
        notes: 'React & Node.js code optimization session.',
        price: services[3].price,
      },
      {
        client: client2._id,
        provider: provider1._id,
        service: services[4]._id,
        date: getDate(1),
        timeSlot: '03:00 PM',
        status: 'PENDING',
        meetingType: 'Phone',
        location: 'Phone Call',
        price: services[4].price,
      },
      {
        client: client3._id,
        provider: provider2._id,
        service: services[2]._id,
        date: getDate(2),
        timeSlot: '10:00 AM',
        status: 'CONFIRMED',
        meetingType: 'In-Person',
        location: 'Rabat Agency Office',
        price: services[2].price,
      },
      {
        client: client1._id,
        provider: provider1._id,
        service: services[0]._id,
        date: getDate(3),
        timeSlot: '04:00 PM',
        status: 'PENDING',
        meetingType: 'Online',
        location: 'Google Meet',
        price: services[0].price,
      },
    ]);

    console.log('[Seed] Database successfully populated!');
    console.log('\n--- Test Accounts ---');
    console.log('Admin:    admin@rendezup.com       / password123');
    console.log('Provider: sarah.alami@rendezup.com / password123');
    console.log('Provider: karim.bennani@rendezup.com / password123');
    console.log('Client:   amine@client.com         / password123');
    console.log('---------------------\n');

    process.exit(0);
  } catch (error) {
    console.error('[Seed Error]:', error);
    process.exit(1);
  }
};

seedData();
