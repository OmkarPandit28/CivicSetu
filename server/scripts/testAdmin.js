import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import User from '../models/User.js';
import { ROLES } from '../utils/constants.js';

async function createAdmin() {
  try {

    // ✅ Add these checks here
    if (!process.env.MONGO_URI?.startsWith('mongodb+srv://')) {
      throw new Error('Invalid MongoDB Atlas URI');
    }

    if (!process.env.ADMIN_INITIAL_PASSWORD) {
      throw new Error('ADMIN_INITIAL_PASSWORD is missing');
    }

    // Connect to MongoDB Atlas
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Atlas Connected');

    const existingAdmin = await User.findOne({
      email: 'admin@civicsetu.gov.in'
    });

    if (existingAdmin) {
      console.log('Admin already exists!');
    } else {
      await User.create({
        name: 'Dr. Neha Patel',
        email: 'admin@civicsetu.gov.in',
        password: process.env.ADMIN_INITIAL_PASSWORD,
        role: ROLES.ADMIN,
        designation: 'Municipal Commissioner & CEO',
        isActive: true
      });

      console.log('✅ Admin created successfully!');
    }

  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await mongoose.disconnect();
  }
}

createAdmin();