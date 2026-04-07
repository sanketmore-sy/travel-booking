const express = require('express');
const router = express.Router();
const User = require('../models/user');

router.get('/register', (req, res) => {
  if (req.session.userId) return res.redirect('/');
  res.render('register', { title: 'Register', error: null });
});

router.post('/register', async (req, res) => {
  try {
    const { name, email, password, confirmPassword, phone } = req.body;
    if (password !== confirmPassword)
      return res.render('register', { title: 'Register', error: 'Passwords do not match.' });
    const exists = await User.findOne({ email });
    if (exists)
      return res.render('register', { title: 'Register', error: 'Email already registered.' });
    const user = await User.create({ name, email, password, phone });
    req.session.userId = user._id;
    req.session.userName = user.name;
    res.redirect('/');
  } catch (e) {
    res.render('register', { title: 'Register', error: 'Something went wrong.' });
  }
});

router.get('/login', (req, res) => {
  if (req.session.userId) return res.redirect('/');
  res.render('login', { title: 'Login', error: null });
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password)))
      return res.render('login', { title: 'Login', error: 'Invalid email or password.' });
    req.session.userId = user._id;
    req.session.userName = user.name;
    res.redirect(req.session.returnTo || '/');
    delete req.session.returnTo;
  } catch (e) {
    res.render('login', { title: 'Login', error: 'Something went wrong.' });
  }
});

router.get('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/auth/login'));
});

module.exports = router;