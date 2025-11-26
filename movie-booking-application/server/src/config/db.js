// MongoDB connection config
const mongoose = require('mongoose');

module.exports = () => {
  const uri = process.env.MONGODB_URI;
  mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
    .then(() => console.log('MongoDB connected'))
    .catch((err) => {
      console.error('MongoDB connection error:', err);
      process.exit(1);
    });
};
