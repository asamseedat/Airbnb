require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Accommodation = require('./models/Accommodation');
const Reservation = require('./models/Reservation');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    await User.deleteMany({});
    await Accommodation.deleteMany({});
    await Reservation.deleteMany({});

    const users = await User.create([
      { firstName: 'John', lastName: 'Doe', email: 'john@example.com', password: 'password123', phoneNumber: '+1234567890', country: 'United States' },
      { firstName: 'Jane', lastName: 'Smith', email: 'jane@example.com', password: 'password123', phoneNumber: '+0987654321', country: 'United Kingdom' },
      { firstName: 'Admin', lastName: 'User', email: 'admin@airbnb.com', password: 'admin123', phoneNumber: '+1122334455', country: 'United States' }
    ]);

    const accommodations = await Accommodation.create([
      {
        title: 'Beachfront Villa in Malibu',
        subtitle: 'Stunning ocean views with private beach access',
        location: { city: 'Malibu', state: 'California', country: 'United States' },
        category: 'Beach',
        images: { main: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800', additional: ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800'] },
        pricePerNight: 350,
        amenities: ['Wi-Fi', 'Pool', 'Kitchen', 'Air conditioning', 'Beach access', 'Parking'],
        availability: { startDate: new Date('2025-01-01'), endDate: new Date('2025-12-31') },
        rating: 4.9,
        host: users[0]._id
      },
      {
        title: 'Mountain Cabin in Aspen',
        subtitle: 'Cozy retreat surrounded by nature',
        location: { city: 'Aspen', state: 'Colorado', country: 'United States' },
        category: 'Mountain',
        images: { main: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800', additional: ['https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800'] },
        pricePerNight: 220,
        amenities: ['Wi-Fi', 'Fireplace', 'Kitchen', 'Heating', 'Parking', 'Hot tub'],
        availability: { startDate: new Date('2025-01-01'), endDate: new Date('2025-12-31') },
        rating: 4.7,
        host: users[0]._id
      },
      {
        title: 'Modern Loft in Manhattan',
        subtitle: 'Heart of NYC with skyline views',
        location: { city: 'New York', state: 'New York', country: 'United States' },
        category: 'City',
        images: { main: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800', additional: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'] },
        pricePerNight: 280,
        amenities: ['Wi-Fi', 'Air conditioning', 'Kitchen', 'Washer', 'Elevator'],
        availability: { startDate: new Date('2025-01-01'), endDate: new Date('2025-12-31') },
        rating: 4.6,
        host: users[1]._id
      },
      {
        title: 'Countryside Cottage in Cotswolds',
        subtitle: 'Peaceful English countryside escape',
        location: { city: 'Cotswolds', state: 'Gloucestershire', country: 'United Kingdom' },
        category: 'Countryside',
        images: { main: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800', additional: ['https://images.unsplash.com/photo-1464146072230-91cabc968266?w=800'] },
        pricePerNight: 150,
        amenities: ['Wi-Fi', 'Garden', 'Kitchen', 'Fireplace', 'Parking'],
        availability: { startDate: new Date('2025-01-01'), endDate: new Date('2025-12-31') },
        rating: 4.8,
        host: users[1]._id
      },
      {
        title: 'Luxury Penthouse in Dubai',
        subtitle: 'Breathtaking views of Burj Khalifa',
        location: { city: 'Dubai', state: 'Dubai', country: 'United Arab Emirates' },
        category: 'City',
        images: { main: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800', additional: ['https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800'] },
        pricePerNight: 500,
        amenities: ['Wi-Fi', 'Pool', 'Gym', 'Air conditioning', 'Concierge', 'Parking'],
        availability: { startDate: new Date('2025-01-01'), endDate: new Date('2025-12-31') },
        rating: 4.9,
        host: users[2]._id
      },
      {
        title: 'Tropical Bungalow in Bali',
        subtitle: 'Private paradise with rice paddy views',
        location: { city: 'Ubud', state: 'Bali', country: 'Indonesia' },
        category: 'Beach',
        images: { main: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800', additional: ['https://images.unsplash.com/photo-1559628233-100c798642d4?w=800'] },
        pricePerNight: 120,
        amenities: ['Wi-Fi', 'Pool', 'Kitchen', 'Air conditioning', 'Garden'],
        availability: { startDate: new Date('2025-01-01'), endDate: new Date('2025-12-31') },
        rating: 4.8,
        host: users[2]._id
      },
      {
        title: 'Historic Apartment in Paris',
        subtitle: 'Charming flat near the Eiffel Tower',
        location: { city: 'Paris', state: 'Île-de-France', country: 'France' },
        category: 'City',
        images: { main: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800', additional: ['https://images.unsplash.com/photo-1541123603104-512919d6a96c?w=800'] },
        pricePerNight: 200,
        amenities: ['Wi-Fi', 'Kitchen', 'Heating', 'Washer', 'Elevator'],
        availability: { startDate: new Date('2025-01-01'), endDate: new Date('2025-12-31') },
        rating: 4.5,
        host: users[0]._id
      },
      {
        title: 'Lakeside Retreat in Como',
        subtitle: 'Italian elegance on Lake Como',
        location: { city: 'Como', state: 'Lombardy', country: 'Italy' },
        category: 'Countryside',
        images: { main: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800', additional: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800'] },
        pricePerNight: 320,
        amenities: ['Wi-Fi', 'Pool', 'Kitchen', 'Garden', 'Lake access', 'Parking'],
        availability: { startDate: new Date('2025-01-01'), endDate: new Date('2025-12-31') },
        rating: 4.9,
        host: users[1]._id
      },
      {
        title: 'Ski Chalet in Zermatt',
        subtitle: 'Matterhorn views with ski-in access',
        location: { city: 'Zermatt', state: 'Valais', country: 'Switzerland' },
        category: 'Mountain',
        images: { main: 'https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=800', additional: ['https://images.unsplash.com/photo-1520984032042-162d526883e0?w=800'] },
        pricePerNight: 450,
        amenities: ['Wi-Fi', 'Fireplace', 'Hot tub', 'Kitchen', 'Ski storage', 'Heating'],
        availability: { startDate: new Date('2025-01-01'), endDate: new Date('2025-12-31') },
        rating: 4.8,
        host: users[2]._id
      },
      {
        title: 'Oceanview Apartment in Sydney',
        subtitle: 'Bondi Beach at your doorstep',
        location: { city: 'Sydney', state: 'New South Wales', country: 'Australia' },
        category: 'Beach',
        images: { main: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800', additional: ['https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800'] },
        pricePerNight: 250,
        amenities: ['Wi-Fi', 'Pool', 'Air conditioning', 'Kitchen', 'Beach access', 'Gym'],
        availability: { startDate: new Date('2025-01-01'), endDate: new Date('2025-12-31') },
        rating: 4.7,
        host: users[0]._id
      },
      {
        title: 'Desert Oasis in Scottsdale',
        subtitle: 'Luxury desert living with mountain views',
        location: { city: 'Scottsdale', state: 'Arizona', country: 'United States' },
        category: 'Countryside',
        images: { main: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800', additional: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800'] },
        pricePerNight: 275,
        amenities: ['Wi-Fi', 'Pool', 'Air conditioning', 'Kitchen', 'Hot tub', 'Parking'],
        availability: { startDate: new Date('2025-01-01'), endDate: new Date('2025-12-31') },
        rating: 4.6,
        host: users[1]._id
      },
      {
        title: 'Treehouse in Costa Rica',
        subtitle: 'Unique jungle experience with wildlife',
        location: { city: 'Monteverde', state: 'Puntarenas', country: 'Costa Rica' },
        category: 'Beach',
        images: { main: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800', additional: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800'] },
        pricePerNight: 180,
        amenities: ['Wi-Fi', 'Kitchen', 'Garden', 'Wildlife tours', 'Breakfast included'],
        availability: { startDate: new Date('2025-01-01'), endDate: new Date('2025-12-31') },
        rating: 4.9,
        host: users[2]._id
      }
    ]);

    await Reservation.create([
      {
        accommodation: accommodations[0]._id,
        user: users[1]._id,
        checkIn: new Date('2025-06-15'),
        checkOut: new Date('2025-06-20'),
        guests: 2,
        totalPrice: 1750,
        payment: { cardNumber: '4111111111111111', expiryDate: '12/26', cvv: '123' }
      },
      {
        accommodation: accommodations[2]._id,
        user: users[0]._id,
        checkIn: new Date('2025-07-01'),
        checkOut: new Date('2025-07-05'),
        guests: 1,
        totalPrice: 1120,
        payment: { cardNumber: '4222222222222222', expiryDate: '06/27', cvv: '456' }
      },
      {
        accommodation: accommodations[5]._id,
        user: users[2]._id,
        checkIn: new Date('2025-08-10'),
        checkOut: new Date('2025-08-17'),
        guests: 3,
        totalPrice: 840,
        payment: { cardNumber: '4333333333333333', expiryDate: '03/28', cvv: '789' }
      }
    ]);

    console.log('Seed data created successfully');
    console.log(`Created ${users.length} users, ${accommodations.length} accommodations, 3 reservations`);
    console.log('\nTest accounts:');
    console.log('  john@example.com / password123');
    console.log('  jane@example.com / password123');
    console.log('  admin@airbnb.com / admin123');

    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
};

seedData();
