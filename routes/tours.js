const express = require('express');
const router = express.Router();
const Tour = require('../models/Tour');

router.get('/', async (req, res) => {
  try {
    const { category, search, maxPrice, duration } = req.query;
    let filter = { available: true };
    if (category && category !== 'All') filter.category = category;
    if (search) filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { destination: { $regex: search, $options: 'i' } }
    ];
    if (maxPrice) filter.price = { $lte: Number(maxPrice) };
    if (duration) filter.duration = { $lte: Number(duration) };
    const tours = await Tour.find(filter).sort({ featured: -1, rating: -1 });
    const categories = ['All', 'Adventure', 'Beach', 'Cultural', 'Wildlife', 'Honeymoon', 'Family'];
    res.render('tours', { title: 'All Tours', tours, categories, query: req.query });
  } catch (e) {
    res.render('error', { title: 'Error', message: 'Could not load tours.' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const tour = await Tour.findById(req.params.id);
    if (!tour) return res.status(404).render('error', { title: '404', message: 'Tour not found.' });
    const related = await Tour.find({ _id: { $ne: tour._id }, category: tour.category, available: true }).limit(3);
    res.render('tour-detail', { title: tour.name, tour, related });
  } catch (e) {
    res.render('error', { title: 'Error', message: 'Could not load tour.' });
  }
});

module.exports = router;