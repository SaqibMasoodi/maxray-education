# MaxRay Education - Google Apps Script Backend

This document contains the Google Apps Script code required to power the backend of the MaxRay Education assessment form. It acts as a webhook that receives JSON data from the Next.js frontend and writes it to a Google Sheet.

## 1. Setup Instructions

1. Go to [Google Sheets](https://sheets.google.com) and create a new blank spreadsheet named **MaxRay Leads DB**.
2. Create the following 6 tabs (worksheets) exactly as named below:
   - `Leads`
   - `Academic`
   - `CareerPrefs`
   - `Preferences`
   - `Behavioural`
   - `StatusLog`
3. Open the **Extensions** menu > **Apps Script**.
4. Delete any code in the editor and paste the complete script provided below.
5. Click the **Save** (floppy disk) icon.
6. (Optional but recommended) Run `setupHeaders()` once manually from the editor to generate the headers.
7. Click the **Deploy** button > **New deployment**.
8. In the "Select type" gear icon, choose **Web app**.
9. Set the configuration to:
   - Execute as: **Me**
   - Who has access: **Anyone**
10. Click **Deploy**. (You may need to review permissions and click "Advanced" > "Go to...").
11. Copy the **Web app URL** provided.
12. Add this URL to your Next.js project's `.env.local` file as `NEXT_PUBLIC_APPS_SCRIPT_URL`.

---

## 2. Google Apps Script Code (`Code.gs`)

```javascript
/**
 * MaxRay Education - Lead Capture Webhook
 * Handles POST requests from the Next.js frontend and writes to Google Sheets.
 */

// Configuration
const SHEET_NAMES = {
  LEADS: "Leads",
  ACADEMIC: "Academic",
  CAREER_PREFS: "CareerPrefs",
  PREFERENCES: "Preferences",
  BEHAVIOURAL: "Behavioural",
  STATUS_LOG: "StatusLog"
};

// Branding
const BRAND_NAME = "MaxRay Education";
const BRAND_EMAIL = "masudisaqib1@gmail.com";

function setupHeaders() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // Define headers for each sheet
  const headers = {
    [SHEET_NAMES.LEADS]: ["Timestamp", "Lead ID", "Name", "Email", "Phone", "Class/Stage", "Stream", "Primary Goal", "Status", "Counsellor Notes", "Next Action Date"],
    [SHEET_NAMES.ACADEMIC]: ["Lead ID", "10th Marks", "12th Marks", "Strong Subjects", "Weak Subjects"],
    [SHEET_NAMES.CAREER_PREFS]: ["Lead ID", "Fields of Interest", "Exam Prep Status", "No. of Attempts", "Aware of Backups"],
    [SHEET_NAMES.PREFERENCES]: ["Lead ID", "India / Abroad / Both", "Countries of Interest", "Budget Range", "Location Flexibility"],
    [SHEET_NAMES.BEHAVIOURAL]: ["Lead ID", "Daily Study Hours", "Stress Level", "Urgency"],
    [SHEET_NAMES.STATUS_LOG]: ["Lead ID", "Changed At", "Old Status", "New Status", "Note"]
  };

  // Write headers if sheets are empty
  for (const sheetName in headers) {
    let sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
    }
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(headers[sheetName]);
      sheet.getRange(1, 1, 1, headers[sheetName].length).setFontWeight("bold").setBackground("#f3f0f2");
    }
  }
}

/**
 * Main Webhook Handler
 */
function doPost(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const leadsSheet = ss.getSheetByName(SHEET_NAMES.LEADS);
    const academicSheet = ss.getSheetByName(SHEET_NAMES.ACADEMIC);
    const careerPrefsSheet = ss.getSheetByName(SHEET_NAMES.CAREER_PREFS);
    const prefsSheet = ss.getSheetByName(SHEET_NAMES.PREFERENCES);
    const behavSheet = ss.getSheetByName(SHEET_NAMES.BEHAVIOURAL);
    const statusLogSheet = ss.getSheetByName(SHEET_NAMES.STATUS_LOG);

    if (!leadsSheet) setupHeaders();

    // Parse incoming JSON data
    let data;
    if (e && e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    } else {
      throw new Error("No data received");
    }

    const timestamp = new Date();
    const leadId = data.leadId || "MR-" + Date.now().toString().slice(-6);

    // 1. Write to Leads Sheet
    leadsSheet.appendRow([
      timestamp,
      leadId,
      data.name || "",
      data.email || "",
      data.phone || "",
      data.stage || "",
      data.stream || "",
      data.goal || "",
      "New", 
      "",    
      ""     
    ]);

    // 2. Write to Academic Sheet
    academicSheet.appendRow([
      leadId,
      data.marks10th || "",
      data.marks12th || "",
      data.strongSubjects || "",
      data.weakSubjects || ""
    ]);

    // 3. Write to CareerPrefs Sheet
    careerPrefsSheet.appendRow([
      leadId,
      data.fieldsOfInterest || "",
      data.examPrep || "",
      data.attempts || "",
      data.backupAwareness || ""
    ]);

    // 4. Write to Preferences Sheet
    prefsSheet.appendRow([
      leadId,
      data.studyLocation || "",
      data.countriesOfInterest || "",
      data.budget || "",
      data.locationFlexibility || ""
    ]);

    // 5. Write to Behavioural Sheet
    behavSheet.appendRow([
      leadId,
      data.studyHours || "",
      data.stressLevel || "",
      data.urgency || ""
    ]);
    
    // 6. Write initial Status Log
    statusLogSheet.appendRow([
      leadId,
      timestamp,
      "-",
      "New",
      "Lead captured via Assessment Form"
    ]);

    // 7. Generate PDF and Email to Student (Skip if it's a test)
    const isTest = data.isTest || (data.name && data.name.includes("(Test)"));
    
    if (data.email && !isTest) {
      generateAndEmailReport(data, leadId);
    }

    return ContentService.createTextOutput(JSON.stringify({ 
      status: "success", 
      message: "Lead captured successfully",
      leadId: leadId
    }))
    .setMimeType(ContentService.MimeType.JSON)
    .setHeader("Access-Control-Allow-Origin", "*");

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ 
      status: "error", 
      message: error.toString()
    }))
    .setMimeType(ContentService.MimeType.JSON)
    .setHeader("Access-Control-Allow-Origin", "*");
  }
}

/**
 * Generates an HTML report, converts to PDF, and emails it.
 */
function generateAndEmailReport(data, leadId) {
  const htmlTemplate = `
    <div style="font-family: sans-serif; padding: 40px; color: #1c1b1f;">
      <div style="border-bottom: 2px solid #4b41e1; padding-bottom: 20px; margin-bottom: 30px;">
        <h1 style="color: #4b41e1; margin: 0;">${BRAND_NAME}</h1>
        <p style="margin: 5px 0; color: #49454f;">Career Assessment Report | Lead ID: ${leadId}</p>
      </div>
      
      <h2 style="color: #4b41e1;">Student Profile</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
        <tr><td style="padding: 10px; border-bottom: 1px solid #e6e0e9; font-weight: bold;">Name</td><td style="padding: 10px; border-bottom: 1px solid #e6e0e9;">${data.name}</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid #e6e0e9; font-weight: bold;">Stream</td><td style="padding: 10px; border-bottom: 1px solid #e6e0e9;">${data.stream}</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid #e6e0e9; font-weight: bold;">Primary Goal</td><td style="padding: 10px; border-bottom: 1px solid #e6e0e9;">${data.goal}</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid #e6e0e9; font-weight: bold;">Location Preference</td><td style="padding: 10px; border-bottom: 1px solid #e6e0e9;">${data.studyLocation}</td></tr>
      </table>

      <h2 style="color: #4b41e1;">Next Steps</h2>
      <p>A MaxRay expert has been assigned to your profile. You can expect a call within 24 hours to discuss your personalized roadmap.</p>
      
      <div style="margin-top: 50px; padding: 20px; background-color: #f3f0f2; border-radius: 10px; font-size: 12px; color: #49454f;">
        <p>This is a preliminary report based on your assessment inputs. For a full consultation, please keep your marks sheets ready for the call.</p>
        <p>© ${new Date().getFullYear()} ${BRAND_NAME}</p>
      </div>
    </div>
  `;

  const blob = Utilities.newBlob(htmlTemplate, 'text/html', 'MaxRay_Career_Profile.html');
  const pdf = blob.getAs('application/pdf').setName(`MaxRay_Report_${leadId}.pdf`);

  const emailBody = `Hi ${data.name},\n\nThank you for completing your career assessment with ${BRAND_NAME}. \n\nYour Lead ID is ${leadId}.\n\nAttached is your preliminary career report. One of our senior counsellors will review your profile and reach out to you on ${data.phone} within 24 hours to discuss your roadmap.\n\nBest Regards,\nTeam MaxRay`;

  MailApp.sendEmail({
    to: data.email,
    subject: `Your Career Roadmap - ${BRAND_NAME} (ID: ${leadId})`,
    body: emailBody,
    attachments: [pdf]
  });
}

function doOptions(e) {
  return ContentService.createTextOutput("")
    .setMimeType(ContentService.MimeType.TEXT)
    .setHeader("Access-Control-Allow-Origin", "*");
}
```

## 3. Testing the Script

Replace `YOUR_WEB_APP_URL_HERE` with your actual deployment URL and run this in your terminal to test:

```bash
curl -L -X POST \
  -H "Content-Type: application/json" \
  -d '{
    "leadId": "MR-TEST01",
    "name": "Test Student",
    "email": "your-email@example.com",
    "phone": "9876543210",
    "stage": "Class 12",
    "stream": "PCM",
    "goal": "Study Abroad",
    "marks10th": "92%",
    "strongSubjects": "Physics, Maths",
    "studyLocation": "Abroad",
    "budget": "20-40L"
  }' \
  "YOUR_WEB_APP_URL_HERE"
```

If successful, you should receive an email with the PDF attachment!
