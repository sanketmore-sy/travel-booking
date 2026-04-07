const express = require('express');
const router = express.Router();
const Tour = require('../models/Tour');
const Booking = require('../models/Booking');

router.get('/', async (req, res) => {
  try {
    const featuredTours = await Tour.find({ featured: true, available: true }).limit(6);
    const fallback = await Tour.find({ available: true }).limit(6);
    res.render('index', {
      title: 'WanderVista',
      tours: featuredTours.length ? featuredTours : fallback,
      success: req.query.success || null
    });
  } catch (e) {
    res.render('index', { title: 'WanderVista', tours: [], success: null });
  }
});

router.get('/seed', async (req, res) => {
  try {
    const count = await Tour.countDocuments();
    if (count > 0) return res.send(`<h2>Already seeded (${count} tours). <a href="/">Go Home</a></h2>`);

    await Tour.insertMany([
      {
        name: 'Golden Triangle India',
        destination: 'Delhi – Agra – Jaipur',
        description: 'Explore the iconic Mughal heritage, vibrant bazaars, and the majestic Taj Mahal on this unforgettable journey through India\'s Golden Triangle.',
        duration: 7, price: 25000, maxGroupSize: 20, category: 'Cultural', difficulty: 'Easy',
        highlights: ['Taj Mahal at sunrise', 'Amber Fort', 'Qutub Minar', 'Hawa Mahal', 'Local markets'],
        includes: ['6 nights hotel', 'Daily breakfast', 'AC transport', 'Expert guide', 'Entry tickets'],
        excludes: ['Flights', 'Lunch & Dinner', 'Personal expenses'],
        rating: 4.8, totalReviews: 245, featured: true,
        image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&auto=format&fit=crop'
      },
      {
        name: 'Goa Beach Paradise',
        destination: 'North & South Goa',
        description: 'Sun, sand, and surf on Goa\'s pristine beaches. Explore Portuguese heritage, spice plantations, and enjoy vibrant nightlife.',
        duration: 5, price: 18000, maxGroupSize: 15, category: 'Beach', difficulty: 'Easy',
        highlights: ['Baga Beach', 'Dudhsagar Waterfalls', 'Old Goa Churches', 'Spice Plantation', 'Night Market'],
        includes: ['4 nights resort', 'Breakfast', 'Airport transfers', 'Sightseeing tours'],
        excludes: ['Flights', 'Water sports', 'Personal expenses'],
        rating: 4.7, totalReviews: 312, featured: true,
        image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop'
      },
      {
        name: 'Kerala Backwaters Bliss',
        destination: 'Alleppey – Munnar – Thekkady',
        description: 'Glide through serene backwaters on a houseboat, explore misty tea gardens, and encounter wildlife in God\'s Own Country.',
        duration: 6, price: 22000, maxGroupSize: 12, category: 'Honeymoon', difficulty: 'Easy',
        highlights: ['Houseboat stay', 'Tea gardens Munnar', 'Periyar Wildlife', 'Kathakali show', 'Ayurvedic spa'],
        includes: ['5 nights including houseboat', 'All meals on houseboat', 'AC transport', 'Guide'],
        excludes: ['Flights', 'Personal expenses', 'Ayurvedic treatments'],
        rating: 4.9, totalReviews: 189, featured: true,
        image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&auto=format&fit=crop'
      },
      {
        name: 'Manali Adventure Trek',
        destination: 'Manali – Solang – Rohtang',
        description: 'Thrilling adventures in the Himalayas with skiing, paragliding, and trekking through snow-capped mountain passes.',
        duration: 6, price: 20000, maxGroupSize: 10, category: 'Adventure', difficulty: 'Challenging',
        highlights: ['Rohtang Pass', 'Skiing Solang Valley', 'Paragliding', 'River rafting', 'Hadimba Temple'],
        includes: ['5 nights hotel', 'Breakfast & Dinner', 'Transport', 'Adventure gear rental'],
        excludes: ['Flights', 'Lunch', 'Personal adventure activities'],
        rating: 4.6, totalReviews: 156, featured: true,
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop'
      },
      {
        name: 'Rajasthan Royal Heritage',
        destination: 'Jaipur – Jodhpur – Udaipur',
        description: 'Live like royalty in the land of Maharajas. Magnificent palaces, desert safari, and the romantic lake city of Udaipur.',
        duration: 10, price: 35000, maxGroupSize: 20, category: 'Cultural', difficulty: 'Easy',
        highlights: ['City Palace', 'Mehrangarh Fort', 'Lake Pichola', 'Camel Safari', 'Folk dance show'],
        includes: ['9 nights heritage hotels', 'Breakfast', 'AC transport', 'Guide', 'Camel safari'],
        excludes: ['Flights', 'Lunch & Dinner', 'Entry fees'],
        rating: 4.8, totalReviews: 203, featured: false,
        image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&auto=format&fit=crop'
      },
      {
        name: 'Andaman Island Escape',
        destination: 'Port Blair – Havelock – Neil Island',
        description: 'Crystal-clear waters, pristine white beaches, and vibrant coral reefs. Perfect for snorkeling, scuba diving, and island life.',
        duration: 7, price: 42000, maxGroupSize: 12, category: 'Beach', difficulty: 'Easy',
        highlights: ['Radhanagar Beach', 'Elephant Beach snorkeling', 'Cellular Jail', 'Scuba diving', 'Glass-bottom boat'],
        includes: ['6 nights hotel & resort', 'Breakfast', 'Ferry tickets', 'Basic water sports', 'Sightseeing'],
        excludes: ['Flights to Port Blair', 'Scuba certification', 'Lunch & Dinner'],
        rating: 4.9, totalReviews: 267, featured: true,
        image: 'https://images.unsplash.com/photo-1583351124772-cd8a8d8c2a85?w=800&auto=format&fit=crop'
      },
      {
        name: 'Jim Corbett Wildlife Safari',
        destination: 'Jim Corbett National Park',
        description: 'Encounter majestic tigers in India\'s oldest national park. Jungle safaris, bird watching, and nature walks.',
        duration: 3, price: 15000, maxGroupSize: 8, category: 'Wildlife', difficulty: 'Moderate',
        highlights: ['Tiger sighting safari', 'Elephant ride', 'Bird watching', 'Nature walk', 'Ramganga River'],
        includes: ['2 nights forest lodge', 'All meals', 'Jeep safari', 'Naturalist guide', 'Park fees'],
        excludes: ['Transport to Corbett', 'Personal expenses'],
        rating: 4.7, totalReviews: 98, featured: false,
        image: 'https://images.unsplash.com/photo-1549366021-9f761d040a94?w=800&auto=format&fit=crop'
      },
      {
        name: 'Ladakh Bike Expedition',
        destination: 'Leh – Nubra – Pangong',
        description: 'The ultimate bucket-list ride through the roof of the world. High-altitude passes, lunar landscapes, and the famous Pangong Lake.',
        duration: 10, price: 45000, maxGroupSize: 8, category: 'Adventure', difficulty: 'Challenging',
        highlights: ['Khardung La Pass', 'Pangong Tso Lake', 'Nubra Valley', 'Magnetic Hill', 'Shanti Stupa'],
        includes: ['9 nights accommodation', 'All meals', 'Royal Enfield rental', 'Mechanic support', 'Permits'],
        excludes: ['Flights to Leh', 'Personal expenses', 'Riding gear'],
        rating: 5.0, totalReviews: 87, featured: true,
        image: 'https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=800&auto=format&fit=crop'
      }
    ]);

    res.send(`
      <style>body{font-family:sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;background:#0f172a;color:white;text-align:center;}</style>
      <div>
        <h1 style="font-size:3rem">✅</h1>
        <h2>8 Tours Added Successfully!</h2>
        <p style="opacity:.7">Your database is ready.</p>
        <a href="/" style="display:inline-block;margin-top:1rem;background:#f97316;color:white;padding:.75rem 2rem;border-radius:8px;text-decoration:none;font-weight:bold;">Go to Website →</a>
      </div>
    `);
  } catch (e) {
    res.status(500).send(`<h2>❌ Error: ${e.message}</h2>`);
  }
});

module.exports = router;