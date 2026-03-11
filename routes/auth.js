const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const Student = require('../models/Student');
const Teacher = require('../models/Teacher');
const { sendStudentWelcome, sendTeacherWelcome, sendPasswordReset } = require('../utils/emailService');

// Register Student
router.post('/register/student', [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  body('lrn').isLength({ min: 12, max: 12 }),
  body('firstName').notEmpty().trim(),
  body('lastName').notEmpty().trim()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password, lrn, firstName, lastName, middleName, gradeLevel, section, strand, gender, parentName, parentEmail, parentContact } = req.body;

    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // Check if LRN already exists
    let student = await Student.findOne({ lrn });
    if (student) {
      return res.status(400).json({ message: 'Student with this LRN already exists' });
    }

    // Create user
    user = new User({
      email,
      password,
      role: 'student'
    });
    await user.save();

    // Create student profile
    student = new Student({
      userId: user._id,
      lrn,
      firstName,
      lastName,
      middleName,
      gradeLevel,
      section,
      strand: strand || 'N/A',
      gender,
      parentGuardian: {
        name: parentName,
        email: parentEmail,
        contactNumber: parentContact
      }
    });
    await student.save();

    // Send welcome email
    await sendStudentWelcome(email, `${firstName} ${lastName}`, lrn, gradeLevel, section, password);

    // Generate JWT token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      message: 'Student registered successfully',
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// Register Teacher
router.post('/register/teacher', [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  body('employeeId').notEmpty(),
  body('firstName').notEmpty().trim(),
  body('lastName').notEmpty().trim()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password, employeeId, firstName, lastName, middleName, department, position } = req.body;

    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // Check if employee ID already exists
    let teacher = await Teacher.findOne({ employeeId });
    if (teacher) {
      return res.status(400).json({ message: 'Teacher with this Employee ID already exists' });
    }

    // Create user
    user = new User({
      email,
      password,
      role: 'teacher'
    });
    await user.save();

    // Create teacher profile
    teacher = new Teacher({
      userId: user._id,
      employeeId,
      firstName,
      lastName,
      middleName,
      department: department || 'Academic',
      position: position || 'Teacher'
    });
    await teacher.save();

    // Send welcome email
    await sendTeacherWelcome(email, `${firstName} ${lastName}`, employeeId, password);

    // Generate JWT token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      message: 'Teacher registered successfully',
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// Login
router.post('/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
});

// Request password reset
router.post('/forgot-password', [
  body('email').isEmail().normalizeEmail()
], async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Generate reset token
    const resetToken = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;

    // Get user name
    let userName = email;
    if (user.role === 'student') {
      const student = await Student.findOne({ userId: user._id });
      if (student) userName = `${student.firstName} ${student.lastName}`;
    } else if (user.role === 'teacher') {
      const teacher = await Teacher.findOne({ userId: user._id });
      if (teacher) userName = `${teacher.firstName} ${teacher.lastName}`;
    }

    // Send password reset email
    await sendPasswordReset(email, userName, resetLink);

    res.json({ message: 'Password reset email sent successfully' });
  } catch (error) {
    console.error('Password reset error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Reset password
router.post('/reset-password', [
  body('token').notEmpty(),
  body('newPassword').isLength({ min: 6 })
], async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Update password
    user.password = newPassword;
    await user.save();

    res.json({ message: 'Password reset successfully' });
  } catch (error) {
    console.error('Password reset error:', error);
    res.status(400).json({ message: 'Invalid or expired token' });
  }
});

module.exports = router;
