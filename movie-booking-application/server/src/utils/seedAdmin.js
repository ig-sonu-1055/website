// Run this script once to create a default admin user
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
require('../../config/db')();

const seedAdmin = async () => {
  const email = 'admin@movie.com';
  const password = 'admin123';
  const name = 'Admin';
  const existing = await User.findOne({ email });
  if (existing) {
    console.log('Admin user already exists');
    process.exit(0);
  }
  const passwordHash = await bcrypt.hash(password, 10);
  await User.create({ name, email, passwordHash, role: 'admin' });
  console.log('Admin user created:', email, password);
  process.exit(0);
};

seedAdmin();
