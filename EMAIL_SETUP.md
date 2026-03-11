# Email Setup Guide

## Overview
The SAO E-Record System uses Gmail SMTP to send automated emails for appointments, attendance alerts, welcome messages, and more.

## Email Templates Available
1. **Appointment Confirmation** - Sent when an appointment is created
2. **Parent Notification** - Sent to parents when their child has an appointment
3. **Appointment Reminder** - Sent 24 hours before appointment
4. **Appointment Cancellation** - Sent when appointment is cancelled
5. **Appointment Reschedule** - Sent when appointment is rescheduled
6. **Student Welcome** - Sent when student registers
7. **Teacher Welcome** - Sent when teacher registers
8. **Attendance Alert** - Sent to parents after 3+ consecutive absences
9. **Password Reset** - Sent when user requests password reset
10. **Class Officer Appointment** - Sent when student is appointed as class officer

## Gmail App Password Setup

### Step 1: Enable 2-Factor Authentication
1. Go to your Google Account: https://myaccount.google.com/
2. Click on "Security" in the left sidebar
3. Under "Signing in to Google", click on "2-Step Verification"
4. Follow the prompts to enable 2FA

### Step 2: Generate App Password
1. Go back to Security settings
2. Under "Signing in to Google", click on "App passwords"
3. Select "Mail" as the app
4. Select "Other (Custom name)" as the device
5. Enter "SAO E-Record System" as the name
6. Click "Generate"
7. Copy the 16-character password (it will look like: `xxxx xxxx xxxx xxxx`)

### Step 3: Configure Environment Variables
1. Open your `.env` file
2. Add your Gmail credentials:
```
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-16-character-app-password
```

**Important:** Use the App Password, NOT your regular Gmail password!

## Testing Email Functionality

### Test Registration Email
```bash
# Register a new student (will send welcome email)
POST http://localhost:5000/api/auth/register/student
Content-Type: application/json

{
  "email": "student@example.com",
  "password": "password123",
  "lrn": "123456789012",
  "firstName": "Juan",
  "lastName": "Dela Cruz",
  "gradeLevel": "Grade 11",
  "section": "STEM A",
  "strand": "STEM",
  "gender": "Male",
  "parentName": "Maria Dela Cruz",
  "parentEmail": "parent@example.com",
  "parentContact": "+63 912 345 6789"
}
```

### Test Appointment Email
```bash
# Create appointment (will send confirmation email)
POST http://localhost:5000/api/appointments
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "studentId": "STUDENT_ID",
  "date": "2026-03-20",
  "time": "10:00 AM",
  "reason": "Academic Concern",
  "notes": "Discuss math grades"
}
```

## Email Sending Functions

All email functions are in `utils/emailService.js`:

```javascript
// Import the service
const { sendAppointmentConfirmation } = require('./utils/emailService');

// Send email
await sendAppointmentConfirmation(
  'student@example.com',
  'Juan Dela Cruz',
  'Ms. Rodriguez',
  'March 20, 2026',
  '10:00 AM',
  'Academic Concern'
);
```

## Troubleshooting

### Error: "Invalid login: 535-5.7.8 Username and Password not accepted"
- Make sure you're using an App Password, not your regular password
- Verify 2FA is enabled on your Google account
- Check that EMAIL_USER and EMAIL_PASS are correctly set in .env

### Error: "Connection timeout"
- Check your internet connection
- Verify Gmail SMTP is not blocked by firewall
- Try using port 587 instead of 465

### Emails not being received
- Check spam/junk folder
- Verify the recipient email address is correct
- Check Gmail's "Sent" folder to confirm email was sent
- Review server logs for error messages

### Rate Limiting
Gmail has sending limits:
- Free Gmail: 500 emails/day
- Google Workspace: 2000 emails/day

If you exceed limits, consider:
- Using a dedicated email service (SendGrid, Mailgun, AWS SES)
- Implementing email queuing
- Batching notifications

## Production Recommendations

For production deployment:

1. **Use a dedicated email service** (SendGrid, Mailgun, AWS SES)
   - Better deliverability
   - Higher sending limits
   - Better analytics

2. **Implement email queuing** (Bull, Bee-Queue)
   - Handle high volume
   - Retry failed sends
   - Better performance

3. **Add email templates versioning**
   - Track template changes
   - A/B testing

4. **Monitor email delivery**
   - Track open rates
   - Monitor bounce rates
   - Log all email sends

## Security Best Practices

1. **Never commit .env file** - Already in .gitignore
2. **Use environment variables** - Never hardcode credentials
3. **Rotate App Passwords regularly** - Every 3-6 months
4. **Use dedicated email account** - Don't use personal email
5. **Enable email logging** - Track all sent emails
6. **Validate email addresses** - Prevent sending to invalid addresses

## Support

For issues or questions:
- Check server logs: `npm run dev`
- Review email templates: `utils/emailTemplates.js`
- Test email service: `utils/emailService.js`
