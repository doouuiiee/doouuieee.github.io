const nodemailer = require('nodemailer');
const emailTemplates = require('./emailTemplates');

// Create transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

// Send email function
const sendEmail = async (to, subject, html) => {
  try {
    const transporter = createTransporter();
    
    const mailOptions = {
      from: `SAO E-Record System <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error: error.message };
  }
};

// Appointment confirmation email
const sendAppointmentConfirmation = async (studentEmail, studentName, teacherName, date, time, reason) => {
  const template = emailTemplates.appointmentConfirmation(studentName, teacherName, date, time, reason);
  return await sendEmail(studentEmail, template.subject, template.html);
};

// Parent notification email
const sendParentNotification = async (parentEmail, parentName, studentName, teacherName, date, time, reason) => {
  const template = emailTemplates.parentNotification(parentName, studentName, teacherName, date, time, reason);
  return await sendEmail(parentEmail, template.subject, template.html);
};

// Appointment reminder email
const sendAppointmentReminder = async (studentEmail, studentName, teacherName, date, time) => {
  const template = emailTemplates.appointmentReminder(studentName, teacherName, date, time);
  return await sendEmail(studentEmail, template.subject, template.html);
};

// Appointment cancellation email
const sendAppointmentCancellation = async (studentEmail, studentName, teacherName, date, time, reason) => {
  const template = emailTemplates.appointmentCancellation(studentName, teacherName, date, time, reason);
  return await sendEmail(studentEmail, template.subject, template.html);
};

// Appointment reschedule email
const sendAppointmentReschedule = async (studentEmail, studentName, teacherName, oldDate, oldTime, newDate, newTime) => {
  const template = emailTemplates.appointmentReschedule(studentName, teacherName, oldDate, oldTime, newDate, newTime);
  return await sendEmail(studentEmail, template.subject, template.html);
};

// Student welcome email
const sendStudentWelcome = async (studentEmail, studentName, lrn, gradeLevel, section, tempPassword) => {
  const template = emailTemplates.studentWelcome(studentName, lrn, gradeLevel, section, tempPassword);
  return await sendEmail(studentEmail, template.subject, template.html);
};

// Teacher welcome email
const sendTeacherWelcome = async (teacherEmail, teacherName, employeeId, tempPassword) => {
  const template = emailTemplates.teacherWelcome(teacherName, employeeId, tempPassword);
  return await sendEmail(teacherEmail, template.subject, template.html);
};

// Attendance alert email
const sendAttendanceAlert = async (parentEmail, parentName, studentName, date, status, consecutiveDays) => {
  const template = emailTemplates.attendanceAlert(parentName, studentName, date, status, consecutiveDays);
  return await sendEmail(parentEmail, template.subject, template.html);
};

// Password reset email
const sendPasswordReset = async (userEmail, userName, resetLink) => {
  const template = emailTemplates.passwordReset(userName, resetLink);
  return await sendEmail(userEmail, template.subject, template.html);
};

// Class officer appointment email
const sendClassOfficerAppointment = async (studentEmail, studentName, position, section, teacherName) => {
  const template = emailTemplates.classOfficerAppointment(studentName, position, section, teacherName);
  return await sendEmail(studentEmail, template.subject, template.html);
};

module.exports = {
  sendEmail,
  sendAppointmentConfirmation,
  sendParentNotification,
  sendAppointmentReminder,
  sendAppointmentCancellation,
  sendAppointmentReschedule,
  sendStudentWelcome,
  sendTeacherWelcome,
  sendAttendanceAlert,
  sendPasswordReset,
  sendClassOfficerAppointment
};
