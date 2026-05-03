/**
 * MaxRay Education - Submission Integration Test
 * Run this to test the Google Apps Script backend, Email, and PDF generation.
 */

const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycby66zJuxeUlW4wIsk-LWZ_RpcNyrbODRBqrqN7_69Kd-w54QeymR4zo9KGHLbqjej1shg/exec";

const testData = {
  leadId: `MR-TEST-${Math.floor(Math.random() * 900000 + 100000)}`,
  name: "Afaan Shah (Test)",
  email: "afaanshah96@gmail.com",
  phone: "+917006570578",
  stage: "Class 12",
  stream: "PCM",
  goal: "Study Abroad",
  marks10th: "94%",
  marks12th: "91%",
  strongSubjects: "Physics, Mathematics, Computer Science",
  weakSubjects: "Chemistry",
  fieldsOfInterest: "Software Engineering, AI, Robotics",
  examPrep: "Self Study",
  attempts: "1st Attempt",
  studyLocation: "Both (India & Abroad)",
  countriesOfInterest: "USA, Germany, UK",
  budget: "20L - 40L",
  locationFlexibility: "High",
  studyHours: "8+ Hours",
  stressLevel: "Moderate",
  urgency: "Immediate",
  isTest: true,
  timestamp: new Date().toISOString()
};

async function runTest() {
  console.log("🚀 Starting Submission Test...");
  console.log(`📌 Lead ID: ${testData.leadId}`);
  console.log(`📧 Target Email: ${testData.email}`);
  
  try {
    const response = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors", // Same as frontend
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(testData)
    });

    console.log("✅ Submission sent to Google Apps Script!");
    console.log("ℹ️ Note: Since we use 'no-cors', we don't get a body back, but the data is sent.");
    console.log("\n--- NEXT STEPS ---");
    console.log("1. Check your Google Sheet (MaxRay Leads DB)");
    console.log(`2. Check the email inbox of ${testData.email} for the PDF report.`);
    
  } catch (error) {
    console.error("❌ Test Failed:", error);
  }
}

runTest();
