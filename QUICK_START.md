# Quick Start Guide

## ✅ Your Configuration is Ready!

Your `.env` file has been created with:
- ✅ Email: sao.digital.records@gmail.com
- ✅ Gmail App Password: configured
- ✅ MongoDB: localhost (default)
- ✅ JWT Secret: configured

## What You Need:

### 1. MongoDB (Database) ✅ ALREADY CONFIGURED!
**You're using MongoDB Atlas (cloud database) - No local installation needed!**

Your database is already set up and running in the cloud:
- ✅ Database: MongoDB Atlas
- ✅ Cluster: cluster0.mr5rsn1.mongodb.net
- ✅ Connection configured in `.env`

**No need to install MongoDB locally!** Your database is in the cloud and always available.

### 2. Email ✅ ALREADY CONFIGURED!
**Your Gmail is already set up in `.env` file:**
- Email: sao.digital.records@gmail.com
- App Password: shxm yuzw rthm jvpq

## 🚀 Start the System:

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Test Email (Optional but Recommended)
```bash
node test-email.js
```
This will send a test email to sao.digital.records@gmail.com to verify everything works.

### Step 3: Start the Server
```bash
npm run dev
```

You should see:
```
Server running on port 5000
MongoDB Connected
```

### Step 4: Open the Application
Open your browser and go to:
```
http://localhost:5000
```

## 📝 Test the System:

### Test 1: Register a Student
1. Go to http://localhost:5000
2. Click "Register"
3. Select "Register as Student"
4. Fill in the form
5. Submit
6. ✅ Check email - you should receive a welcome email!

### Test 2: Create an Appointment (After registering teacher)
1. Register as a teacher
2. Login
3. Create an appointment for a student
4. ✅ Student and parent will receive email notifications!

## 🔧 Troubleshooting:

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** You're using MongoDB Atlas (cloud), not local MongoDB. This error shouldn't occur. If it does, check your `.env` file has the correct Atlas connection string.

### Email Not Sending
```
Error: Invalid login: 535-5.7.8 Username and Password not accepted
```
**Solution:** 
- The App Password might have expired
- Generate a new App Password from Google Account settings
- Update `.env` file with new password

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:** Change PORT in `.env` to 3000 or 8080

## 📊 What Happens When:

### Student Registers:
1. Account created in MongoDB
2. Welcome email sent to student
3. Login credentials provided

### Appointment Created:
1. Appointment saved in MongoDB
2. Confirmation email sent to student
3. Notification email sent to parent

### Attendance Submitted:
1. Attendance recorded in MongoDB
2. If student has 3+ consecutive absences:
   - Alert email sent to parent

### Password Reset:
1. User requests reset
2. Reset link emailed
3. User clicks link and sets new password

## 🎯 Next Steps:

1. ✅ MongoDB Atlas configured (cloud database)
2. ✅ Email configured
3. ✅ Run `npm install`
4. ✅ Test email with `node test-email.js`
5. ✅ Start server with `npm run dev`
6. ✅ Register test accounts
7. ✅ Test email notifications

## 📚 Additional Resources:

- **Email Setup:** See `EMAIL_SETUP.md`
- **API Documentation:** See `README.md`
- **MongoDB Docs:** https://docs.mongodb.com/manual/installation/

## ⚠️ Important Security Notes:

1. **Never commit `.env` file** - It's already in `.gitignore`
2. **Change JWT_SECRET** - Use a random string for production
3. **Keep App Password secure** - Don't share it
4. **MongoDB Atlas is secure** - Your database credentials are protected

## 🆘 Need Help?

If you encounter issues:
1. Check internet connection (for MongoDB Atlas)
2. Check server logs in terminal
3. Test email: `node test-email.js`
4. Verify `.env` file exists and has correct values
