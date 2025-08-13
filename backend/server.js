const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { MongoClient, ObjectId } = require('mongodb');
const bcrypt = require('bcrypt');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB URI and Database Name
const uri = process.env.MONGO_URI || 'mongodb://localhost:27017';
const dbName = process.env.DB_NAME || 'STJindia';

let db;
let client;

// Function to Connect to MongoDB
async function connectToDatabase() {
  try {
    client = new MongoClient(uri);
    await client.connect();
    db = client.db(dbName);
    console.log(`✅ Connected to MongoDB database: ${dbName}`);
  } catch (error) {
    console.error('❌ Error connecting to MongoDB:', error);
    process.exit(1);
  }
}

// Get DB Instance
function getDatabase() {
  if (!db) {
    throw new Error('Database not connected. Call connectToDatabase first.');
  }
  return db;
}

// Call DB connection on server start
connectToDatabase();

// Register User
app.post('/api/register', async (req, res) => {
  const { username, password, confirmPassword, phone, email, gender, terms } = req.body;

  if (!username || !password || !confirmPassword || !email || !terms) {
    return res.status(400).json({ message: 'All required fields must be filled' });
  }
  if (password !== confirmPassword) {
    return res.status(400).json({ message: 'Passwords do not match' });
  }

  try {
    const db = getDatabase();
    const existingUser = await db.collection('login').findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const newUser = { username, password: hashedPassword, phone, email, gender, terms };
    const result = await db.collection('login').insertOne(newUser);
    console.log('✅ User inserted with ID:', result.insertedId);

    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    console.error('❌ Error inserting user:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Login
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  try {
    const db = getDatabase();
    const user = await db.collection('login').findOne({ email });

    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    res.status(200).json({
      message: 'Login successful',
      user: { username: user.username, email: user.email }
    });
  } catch (error) {
    console.error('❌ Error during login:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Save Booking
app.post('/api/bookings', async (req, res) => {
  const { email, cart, tripDetails, totalPrice, days } = req.body;

  if (!email || !cart || !tripDetails || !totalPrice || !days) {
    return res.status(400).json({ message: 'All booking fields are required' });
  }

  try {
    const db = getDatabase();
    const booking = {
      email,
      cart,
      tripDetails,
      totalPrice,
      days,
      payment_status: 'Pending',
      createdAt: new Date()
    };
    const result = await db.collection('bookings').insertOne(booking);

    console.log('✅ Booking inserted with ID:', result.insertedId);
    // Update booked status to true for all cars in the cart
    const updateRequests = cart.map(car =>
      db.collection('cars').updateOne(
        { name: car.name },
        { $set: { booked: true } }
      )
    );
    await Promise.all(updateRequests);
    console.log('✅ Updated booked status for booked cars');
    res.status(201).json({ message: 'Booking saved successfully' });
  } catch (error) {
    console.error('❌ Error saving booking:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get Bookings by Email
app.get('/api/bookings/:email', async (req, res) => {
  const { email } = req.params;

  try {
    const db = getDatabase();
    const bookings = await db.collection('bookings').find({ email: email.toLowerCase() }).toArray();
    res.status(200).json(bookings);
  } catch (error) {
    console.error('❌ Error fetching bookings:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get All Bookings
app.get('/api/bookings', async (req, res) => {
  try {
    const db = getDatabase();
    const bookings = await db.collection('bookings').find({}).toArray();
    res.status(200).json(bookings);
  } catch (error) {
    console.error('❌ Error fetching all bookings:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update Booking Payment Status
app.patch('/api/bookings/:id/payment-status', async (req, res) => {
  const { id } = req.params;
  const { payment_status } = req.body;

  if (!id || !payment_status || !['Paid', 'Not Paid'].includes(payment_status)) {
    return res.status(400).json({ message: 'Valid booking ID and payment status (Paid or Not Paid) are required' });
  }

  try {
    const db = getDatabase();
    const result = await db.collection('bookings').updateOne(
      { _id: new ObjectId(id) },
      { $set: { payment_status } }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    console.log(`✅ Updated payment status for booking ID ${id} to ${payment_status}`);
    res.status(200).json({ message: `Payment status updated to ${payment_status}` });
  } catch (error) {
    console.error('❌ Error updating payment status:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get All Users (excluding passwords)
app.get('/api/users', async (req, res) => {
  try {
    const db = getDatabase();
    const users = await db.collection('login').find({}, { projection: { password: 0 } }).toArray();
    res.status(200).json(users);
  } catch (error) {
    console.error('❌ Error fetching users:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete User by Email
app.delete('/api/users/:email', async (req, res) => {
  const { email } = req.params;

  if (!email) {
    return res.status(400).json({ message: 'Email is required' });
  }

  try {
    const db = getDatabase();
    const result = await db.collection('login').deleteOne({ email: email.toLowerCase() });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    console.log(`🗑️ Deleted user with email: ${email}`);
    res.status(200).json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('❌ Error deleting user:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Insert Cars
app.post('/api/cars', async (req, res) => {
  const cars = req.body;

  if (!Array.isArray(cars) || cars.length === 0) {
    return res.status(400).json({ message: 'Array of cars is required' });
  }

  const carsWithBookedStatus = cars.map(car => ({
    ...car,
    booked: true,
    createdAt: new Date()
  }));

  try {
    const db = getDatabase();
    const result = await db.collection('cars').insertMany(carsWithBookedStatus, { ordered: false });
    console.log(`✅ Inserted ${result.insertedCount} cars`);
    res.status(201).json({ message: 'Cars inserted successfully', insertedCount: result.insertedCount });
  } catch (error) {
    console.error('❌ Error inserting cars:', error);
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Duplicate car names detected' });
    }
    return res.status(500).json({ message: 'Server error' });
  }
});

// Get All Cars
app.get('/api/cars', async (req, res) => {
  try {
    const db = getDatabase();
    const cars = await db.collection('cars')
      .find({})
      .project({
        name: 1,
        price: 1,
        image: 1,
        features: 1,
        description: 1,
        booked: 1,
        _id: 0
      })
      .toArray();
    res.status(200).json(cars);
  } catch (error) {
    console.error('❌ Error fetching cars:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Debug Endpoint to List All Car Names
app.get('/api/cars/debug', async (req, res) => {
  try {
    const db = getDatabase();
    const carNames = await db.collection('cars')
      .find({})
      .project({ name: 1, booked: 1, _id: 0 })
      .toArray();
    console.log('Cars in database:', carNames);
    res.status(200).json(carNames);
  } catch (error) {
    console.error('❌ Error fetching car names for debug:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Migrate Cars to Add Booked Field
app.post('/api/cars/migrate', async (req, res) => {
  try {
    const db = getDatabase();
    const result = await db.collection('cars').updateMany(
      { booked: { $exists: false } },
      { $set: { booked: true } }
    );
    console.log(`✅ Migrated ${result.modifiedCount} cars to include booked field`);
    res.status(200).json({ message: `Migrated ${result.modifiedCount} cars to include booked field` });
  } catch (error) {
    console.error('❌ Error migrating cars:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Book a Vehicle
app.post('/api/booked-vehicles', async (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: 'Car name is required' });
  }

  try {
    const db = getDatabase();
    const car = await db.collection('cars').findOne({ name });
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }
    if (car.booked === false) {
      return res.status(400).json({ message: 'Car is already booked' });
    }

    const result = await db.collection('cars').updateOne(
      { name },
      { $set: { booked: false } }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: 'Car not found' });
    }

    console.log(`✅ Booked car: ${name}`);
    res.status(200).json({ message: 'Car booked successfully' });
  } catch (error) {
    console.error('❌ Error booking vehicle:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update Car Booked Status
app.patch('/api/cars/:name/booked', async (req, res) => {
  const { name } = req.params;
  const { booked } = req.body;
  const decodedName = decodeURIComponent(name);

  if (!decodedName || typeof booked !== 'boolean') {
    return res.status(400).json({ message: 'Car name and valid booked status (true/false) are required' });
  }

  try {
    const db = getDatabase();
    console.log(`Attempting to update booked status for car: ${decodedName} to ${booked}`);
    const result = await db.collection('cars').updateOne(
      { name: { $regex: `^${decodedName}$`, $options: 'i' } },
      { $set: { booked } }
    );

    if (result.matchedCount === 0) {
      console.log(`Car not found: ${decodedName}`);
      return res.status(404).json({ message: `Car '${decodedName}' not found` });
    }

    console.log(`✅ Updated booked status for car ${decodedName} to ${booked}`);
    res.status(200).json({ message: `Car status updated to ${booked ? 'Available' : 'Booked'}` });
  } catch (error) {
    console.error('❌ Error updating booked status:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Graceful shutdown
process.on('SIGTERM', async () => {
  console.log('SIGTERM received. Closing MongoDB connection...');
  if (client) {
    await client.close();
  }
  process.exit(0);
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});