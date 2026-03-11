// Quick Email Test Script
// Run with: node test-email.js

require('dotenv').config();
const { sendEmail } = require('./utils/emailService');

async function testEmail() {
  console.log('Testing email configuration...\n');
  
  // Check environment variables
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.error('❌ ERROR: EMAIL_USER and EMAIL_PASS must be set in .env file');
    console.log('\nPlease configure your .env file:');
    console.log('EMAIL_USER=your-email@gmail.com');
    console.log('EMAIL_PASS=your-app-password');
    console.log('\nSee EMAIL_SETUP.md for detailed instructions.');
    process.exit(1);
  }

  console.log('✓ Environment variables found');
  console.log(`  EMAIL_USER: ${process.env.EMAIL_USER}`);
  console.log(`  EMAIL_PASS: ${'*'.repeat(16)}\n`);

  // Test email
  const testRecipient = process.env.EMAIL_USER; // Send to yourself
  
  console.log(`Sending test email to: ${testRecipient}...`);
  
  const result = await sendEmail(
    testRecipient,
    'SAO E-Record System - Test Email',
    `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #799851;">✅ Email System Test Successful!</h2>
        <p>Your SAO E-Record System email configuration is working correctly.</p>
        <p><strong>Configuration Details:</strong></p>
        <ul>
          <li>Email Service: Gmail SMTP</li>
          <li>Sender: ${process.env.EMAIL_USER}</li>
          <li>Status: Active</li>
        </ul>
        <p>You can now use the following email features:</p>
        <ul>
          <li>Student/Teacher welcome emails</li>
          <li>Appointment notifications</li>
          <li>Parent notifications</li>
          <li>Attendance alerts</li>
          <li>Password reset emails</li>
          <li>Class officer notifications</li>
        </ul>
        <hr style="border: 1px solid #ddd; margin: 20px 0;">
        <p style="color: #666; font-size: 12px;">
          This is an automated test email from SAO E-Record Filing System<br>
          Cordova Catholic School Multipurpose Cooperative
        </p>
      </div>
    `
  );

  if (result.success) {
    console.log('\n✅ SUCCESS! Email sent successfully!');
    console.log(`   Message ID: ${result.messageId}`);
    console.log('\nCheck your inbox (and spam folder) for the test email.');
    console.log('\nYour email system is ready to use! 🎉');
  } else {
    console.log('\n❌ FAILED! Email could not be sent.');
    console.log(`   Error: ${result.error}`);
    console.log('\nTroubleshooting:');
    console.log('1. Verify your Gmail App Password is correct');
    console.log('2. Make sure 2FA is enabled on your Google account');
    console.log('3. Check your internet connection');
    console.log('4. See EMAIL_SETUP.md for detailed instructions');
  }
}

testEmail().catch(error => {
  console.error('\n❌ Unexpected error:', error.message);
  process.exit(1);
});
