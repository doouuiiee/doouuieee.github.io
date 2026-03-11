// ============================================
// EMAIL TEMPLATES - SAO E-Record Filing System
// ============================================

/**
 * Appointment Confirmation Email Template
 * Sent to student when appointment is created
 */
const appointmentConfirmation = (studentName, teacherName, date, time, reason, category) => {
  return {
    subject: 'SAO Appointment Confirmation',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #2c3e50; color: white; padding: 20px; text-align: center; }
          .content { background-color: #f9f9f9; padding: 20px; border: 1px solid #ddd; }
          .details { background-color: white; padding: 15px; margin: 15px 0; border-left: 4px solid #3498db; }
          .footer { text-align: center; padding: 20px; color: #777; font-size: 12px; }
          .important { color: #e74c3c; font-weight: bold; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>SAO Appointment Confirmation</h2>
            <p>Cordova Catholic School Multipurpose Cooperative</p>
          </div>
          <div class="content">
            <p>Dear ${studentName},</p>
            <p>This is to confirm your appointment with the Students Affairs Office (SAO).</p>
            
            <div class="details">
              <h3>Appointment Details:</h3>
              <p><strong>Teacher:</strong> ${teacherName}</p>
              <p><strong>Date:</strong> ${date}</p>
              <p><strong>Time:</strong> ${time}</p>
              <p><strong>Category:</strong> ${category}</p>
              <p><strong>Reason:</strong> ${reason}</p>
            </div>
            
            <p class="important">Please arrive 5 minutes before your scheduled time.</p>
            <p>If you need to reschedule or have any questions, please contact the SAO office immediately.</p>
          </div>
          <div class="footer">
            <p>This is an automated message from SAO E-Record Filing System</p>
            <p>&copy; ${new Date().getFullYear()} Cordova Catholic School Multipurpose Cooperative</p>
          </div>
        </div>
      </body>
      </html>
    `
  };
};

/**
 * Parent/Guardian Notification Email Template
 * Sent to parent when appointment is created
 */
const parentNotification = (parentName, studentName, teacherName, date, time, reason, category) => {
  return {
    subject: `SAO Appointment Notice for ${studentName}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #e74c3c; color: white; padding: 20px; text-align: center; }
          .content { background-color: #f9f9f9; padding: 20px; border: 1px solid #ddd; }
          .details { background-color: white; padding: 15px; margin: 15px 0; border-left: 4px solid #e74c3c; }
          .footer { text-align: center; padding: 20px; color: #777; font-size: 12px; }
          .notice { background-color: #fff3cd; padding: 10px; border-radius: 5px; margin: 15px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>SAO Appointment Notice</h2>
            <p>Cordova Catholic School Multipurpose Cooperative</p>
          </div>
          <div class="content">
            <p>Dear ${parentName},</p>
            <p>We are writing to inform you that your child has been scheduled for an appointment with the Students Affairs Office (SAO).</p>
            
            <div class="details">
              <h3>Appointment Details:</h3>
              <p><strong>Student:</strong> ${studentName}</p>
              <p><strong>SAO Teacher:</strong> ${teacherName}</p>
              <p><strong>Date:</strong> ${date}</p>
              <p><strong>Time:</strong> ${time}</p>
              <p><strong>Category:</strong> ${category}</p>
              <p><strong>Reason:</strong> ${reason}</p>
            </div>
            
            <div class="notice">
              <p><strong>Note:</strong> Your child is expected to attend this appointment. If there are any concerns or if you would like to discuss this matter, please contact the SAO office.</p>
            </div>
            
            <p>Thank you for your cooperation and support in your child's development.</p>
          </div>
          <div class="footer">
            <p>This is an automated message from SAO E-Record Filing System</p>
            <p>&copy; ${new Date().getFullYear()} Cordova Catholic School Multipurpose Cooperative</p>
          </div>
        </div>
      </body>
      </html>
    `
  };
};


/**
 * Appointment Reminder Email Template
 * Sent 24 hours before appointment
 */
const appointmentReminder = (studentName, teacherName, date, time, reason) => {
  return {
    subject: 'Reminder: SAO Appointment Tomorrow',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #f39c12; color: white; padding: 20px; text-align: center; }
          .content { background-color: #f9f9f9; padding: 20px; border: 1px solid #ddd; }
          .details { background-color: white; padding: 15px; margin: 15px 0; border-left: 4px solid #f39c12; }
          .footer { text-align: center; padding: 20px; color: #777; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>⏰ Appointment Reminder</h2>
            <p>Cordova Catholic School Multipurpose Cooperative</p>
          </div>
          <div class="content">
            <p>Dear ${studentName},</p>
            <p>This is a friendly reminder about your upcoming SAO appointment tomorrow.</p>
            
            <div class="details">
              <h3>Appointment Details:</h3>
              <p><strong>Teacher:</strong> ${teacherName}</p>
              <p><strong>Date:</strong> ${date}</p>
              <p><strong>Time:</strong> ${time}</p>
              <p><strong>Reason:</strong> ${reason}</p>
            </div>
            
            <p>Please ensure you arrive on time. If you cannot attend, please inform the SAO office as soon as possible.</p>
          </div>
          <div class="footer">
            <p>This is an automated message from SAO E-Record Filing System</p>
            <p>&copy; ${new Date().getFullYear()} Cordova Catholic School Multipurpose Cooperative</p>
          </div>
        </div>
      </body>
      </html>
    `
  };
};

/**
 * Appointment Cancellation Email Template
 * Sent when appointment is cancelled
 */
const appointmentCancellation = (studentName, teacherName, date, time, reason) => {
  return {
    subject: 'SAO Appointment Cancelled',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #95a5a6; color: white; padding: 20px; text-align: center; }
          .content { background-color: #f9f9f9; padding: 20px; border: 1px solid #ddd; }
          .details { background-color: white; padding: 15px; margin: 15px 0; border-left: 4px solid #95a5a6; }
          .footer { text-align: center; padding: 20px; color: #777; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>Appointment Cancelled</h2>
            <p>Cordova Catholic School Multipurpose Cooperative</p>
          </div>
          <div class="content">
            <p>Dear ${studentName},</p>
            <p>Your SAO appointment has been cancelled.</p>
            
            <div class="details">
              <h3>Cancelled Appointment:</h3>
              <p><strong>Teacher:</strong> ${teacherName}</p>
              <p><strong>Date:</strong> ${date}</p>
              <p><strong>Time:</strong> ${time}</p>
              <p><strong>Reason:</strong> ${reason}</p>
            </div>
            
            <p>If you have any questions or need to schedule a new appointment, please contact the SAO office.</p>
          </div>
          <div class="footer">
            <p>This is an automated message from SAO E-Record Filing System</p>
            <p>&copy; ${new Date().getFullYear()} Cordova Catholic School Multipurpose Cooperative</p>
          </div>
        </div>
      </body>
      </html>
    `
  };
};

/**
 * Appointment Rescheduled Email Template
 * Sent when appointment is rescheduled
 */
const appointmentRescheduled = (studentName, teacherName, oldDate, oldTime, newDate, newTime, reason) => {
  return {
    subject: 'SAO Appointment Rescheduled',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #3498db; color: white; padding: 20px; text-align: center; }
          .content { background-color: #f9f9f9; padding: 20px; border: 1px solid #ddd; }
          .details { background-color: white; padding: 15px; margin: 15px 0; border-left: 4px solid #3498db; }
          .old-schedule { text-decoration: line-through; color: #999; }
          .new-schedule { color: #27ae60; font-weight: bold; }
          .footer { text-align: center; padding: 20px; color: #777; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>Appointment Rescheduled</h2>
            <p>Cordova Catholic School Multipurpose Cooperative</p>
          </div>
          <div class="content">
            <p>Dear ${studentName},</p>
            <p>Your SAO appointment has been rescheduled to a new date and time.</p>
            
            <div class="details">
              <h3>Previous Schedule:</h3>
              <p class="old-schedule"><strong>Date:</strong> ${oldDate}</p>
              <p class="old-schedule"><strong>Time:</strong> ${oldTime}</p>
              
              <h3>New Schedule:</h3>
              <p class="new-schedule"><strong>Date:</strong> ${newDate}</p>
              <p class="new-schedule"><strong>Time:</strong> ${newTime}</p>
              
              <p><strong>Teacher:</strong> ${teacherName}</p>
              <p><strong>Reason:</strong> ${reason}</p>
            </div>
            
            <p>Please make note of the new schedule. If you cannot attend, please contact the SAO office immediately.</p>
          </div>
          <div class="footer">
            <p>This is an automated message from SAO E-Record Filing System</p>
            <p>&copy; ${new Date().getFullYear()} Cordova Catholic School Multipurpose Cooperative</p>
          </div>
        </div>
      </body>
      </html>
    `
  };
};

/**
 * Welcome Email for New Student Registration
 */
const studentWelcome = (studentName, lrn, gradeLevel, section) => {
  return {
    subject: 'Welcome to SAO E-Record Filing System',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #27ae60; color: white; padding: 20px; text-align: center; }
          .content { background-color: #f9f9f9; padding: 20px; border: 1px solid #ddd; }
          .details { background-color: white; padding: 15px; margin: 15px 0; border-left: 4px solid #27ae60; }
          .footer { text-align: center; padding: 20px; color: #777; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>Welcome to SAO E-Record System!</h2>
            <p>Cordova Catholic School Multipurpose Cooperative</p>
          </div>
          <div class="content">
            <p>Dear ${studentName},</p>
            <p>Your account has been successfully created in the SAO E-Record Filing System.</p>
            
            <div class="details">
              <h3>Your Information:</h3>
              <p><strong>LRN:</strong> ${lrn}</p>
              <p><strong>Grade Level:</strong> ${gradeLevel}</p>
              <p><strong>Section:</strong> ${section}</p>
            </div>
            
            <p>You can now log in to the system to:</p>
            <ul>
              <li>View your appointments</li>
              <li>Check attendance records</li>
              <li>Update your profile</li>
            </ul>
            
            <p>If you have any questions, please contact the SAO office.</p>
          </div>
          <div class="footer">
            <p>This is an automated message from SAO E-Record Filing System</p>
            <p>&copy; ${new Date().getFullYear()} Cordova Catholic School Multipurpose Cooperative</p>
          </div>
        </div>
      </body>
      </html>
    `
  };
};


/**
 * Welcome Email for New Teacher Registration
 */
const teacherWelcome = (teacherName, office, advisorySection) => {
  return {
    subject: 'Welcome to SAO E-Record Filing System',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #8e44ad; color: white; padding: 20px; text-align: center; }
          .content { background-color: #f9f9f9; padding: 20px; border: 1px solid #ddd; }
          .details { background-color: white; padding: 15px; margin: 15px 0; border-left: 4px solid #8e44ad; }
          .footer { text-align: center; padding: 20px; color: #777; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>Welcome to SAO E-Record System!</h2>
            <p>Cordova Catholic School Multipurpose Cooperative</p>
          </div>
          <div class="content">
            <p>Dear ${teacherName},</p>
            <p>Your teacher account has been successfully created in the SAO E-Record Filing System.</p>
            
            <div class="details">
              <h3>Your Information:</h3>
              <p><strong>Office:</strong> ${office}</p>
              ${advisorySection ? `<p><strong>Advisory Section:</strong> ${advisorySection}</p>` : ''}
            </div>
            
            <p>You can now log in to the system to:</p>
            <ul>
              <li>Manage student appointments</li>
              <li>Track attendance records</li>
              <li>View student information</li>
              <li>Update your profile</li>
            </ul>
            
            <p>If you have any questions, please contact the system administrator.</p>
          </div>
          <div class="footer">
            <p>This is an automated message from SAO E-Record Filing System</p>
            <p>&copy; ${new Date().getFullYear()} Cordova Catholic School Multipurpose Cooperative</p>
          </div>
        </div>
      </body>
      </html>
    `
  };
};

/**
 * Attendance Alert Email Template
 * Sent when student has attendance issues
 */
const attendanceAlert = (studentName, parentName, absences, tardiness, gradeLevel, section) => {
  return {
    subject: `Attendance Alert for ${studentName}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #e67e22; color: white; padding: 20px; text-align: center; }
          .content { background-color: #f9f9f9; padding: 20px; border: 1px solid #ddd; }
          .details { background-color: white; padding: 15px; margin: 15px 0; border-left: 4px solid #e67e22; }
          .alert { background-color: #fff3cd; padding: 10px; border-radius: 5px; margin: 15px 0; border: 1px solid #ffc107; }
          .footer { text-align: center; padding: 20px; color: #777; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>⚠️ Attendance Alert</h2>
            <p>Cordova Catholic School Multipurpose Cooperative</p>
          </div>
          <div class="content">
            <p>Dear ${parentName},</p>
            <p>We would like to bring to your attention the attendance record of your child.</p>
            
            <div class="details">
              <h3>Student Information:</h3>
              <p><strong>Name:</strong> ${studentName}</p>
              <p><strong>Grade Level:</strong> ${gradeLevel}</p>
              <p><strong>Section:</strong> ${section}</p>
            </div>
            
            <div class="alert">
              <h3>Attendance Summary:</h3>
              <p><strong>Total Absences:</strong> ${absences}</p>
              <p><strong>Total Tardiness:</strong> ${tardiness}</p>
            </div>
            
            <p>Regular attendance is crucial for academic success. We encourage you to discuss this matter with your child and help ensure consistent attendance.</p>
            <p>If there are any concerns or circumstances we should be aware of, please contact the SAO office.</p>
          </div>
          <div class="footer">
            <p>This is an automated message from SAO E-Record Filing System</p>
            <p>&copy; ${new Date().getFullYear()} Cordova Catholic School Multipurpose Cooperative</p>
          </div>
        </div>
      </body>
      </html>
    `
  };
};

/**
 * Password Reset Email Template
 */
const passwordReset = (userName, resetLink) => {
  return {
    subject: 'Password Reset Request - SAO E-Record System',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #34495e; color: white; padding: 20px; text-align: center; }
          .content { background-color: #f9f9f9; padding: 20px; border: 1px solid #ddd; }
          .button { display: inline-block; padding: 12px 24px; background-color: #3498db; color: white; text-decoration: none; border-radius: 5px; margin: 15px 0; }
          .warning { background-color: #ffebee; padding: 10px; border-radius: 5px; margin: 15px 0; border: 1px solid #ef5350; }
          .footer { text-align: center; padding: 20px; color: #777; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>🔐 Password Reset Request</h2>
            <p>Cordova Catholic School Multipurpose Cooperative</p>
          </div>
          <div class="content">
            <p>Dear ${userName},</p>
            <p>We received a request to reset your password for the SAO E-Record Filing System.</p>
            
            <p>Click the button below to reset your password:</p>
            <a href="${resetLink}" class="button">Reset Password</a>
            
            <p>Or copy and paste this link into your browser:</p>
            <p style="word-break: break-all; color: #3498db;">${resetLink}</p>
            
            <div class="warning">
              <p><strong>Security Notice:</strong></p>
              <ul>
                <li>This link will expire in 1 hour</li>
                <li>If you didn't request this reset, please ignore this email</li>
                <li>Never share this link with anyone</li>
              </ul>
            </div>
          </div>
          <div class="footer">
            <p>This is an automated message from SAO E-Record Filing System</p>
            <p>&copy; ${new Date().getFullYear()} Cordova Catholic School Multipurpose Cooperative</p>
          </div>
        </div>
      </body>
      </html>
    `
  };
};

/**
 * Class Officer Appointment Email Template
 */
const classOfficerAppointment = (studentName, position, section, gradeLevel) => {
  return {
    subject: 'Congratulations! Class Officer Appointment',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #16a085; color: white; padding: 20px; text-align: center; }
          .content { background-color: #f9f9f9; padding: 20px; border: 1px solid #ddd; }
          .details { background-color: white; padding: 15px; margin: 15px 0; border-left: 4px solid #16a085; }
          .congratulations { background-color: #d4edda; padding: 15px; border-radius: 5px; margin: 15px 0; text-align: center; }
          .footer { text-align: center; padding: 20px; color: #777; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>🎉 Class Officer Appointment</h2>
            <p>Cordova Catholic School Multipurpose Cooperative</p>
          </div>
          <div class="content">
            <p>Dear ${studentName},</p>
            
            <div class="congratulations">
              <h3>Congratulations!</h3>
              <p>You have been appointed as a Class Officer</p>
            </div>
            
            <div class="details">
              <h3>Appointment Details:</h3>
              <p><strong>Position:</strong> ${position}</p>
              <p><strong>Grade Level:</strong> ${gradeLevel}</p>
              <p><strong>Section:</strong> ${section}</p>
            </div>
            
            <p>This is a position of responsibility and leadership. We trust that you will serve your classmates with dedication and integrity.</p>
            
            <p><strong>Your responsibilities include:</strong></p>
            <ul>
              <li>Representing your class in school activities</li>
              <li>Assisting teachers and school administration</li>
              <li>Being a role model for your peers</li>
              <li>Helping maintain order and discipline</li>
            </ul>
            
            <p>Congratulations once again, and we wish you success in your new role!</p>
          </div>
          <div class="footer">
            <p>This is an automated message from SAO E-Record Filing System</p>
            <p>&copy; ${new Date().getFullYear()} Cordova Catholic School Multipurpose Cooperative</p>
          </div>
        </div>
      </body>
      </html>
    `
  };
};

// Export all templates
module.exports = {
  appointmentConfirmation,
  parentNotification,
  appointmentReminder,
  appointmentCancellation,
  appointmentRescheduled,
  studentWelcome,
  teacherWelcome,
  attendanceAlert,
  passwordReset,
  classOfficerAppointment
};
