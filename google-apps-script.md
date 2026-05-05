# MaxRay Education - Google Apps Script Backend (Single Sheet)

This document contains the Google Apps Script code required to power the backend of the MaxRay Education assessment form. It writes everything into a single, clean database.

## 1. Setup Instructions

1. Go to [Google Sheets](https://sheets.google.com) and create a new blank spreadsheet named **MaxRay Leads DB**.
2. Create just one tab named exactly: `All Leads`. (You can delete "Sheet1").
3. Open the **Extensions** menu > **Apps Script**.
4. Delete any code in the editor and paste the complete script provided below.
5. Click the **Save** (floppy disk) icon.
6. Click the dropdown next to the "Run" button at the top, select `formatSheets`, and click **Run**. Grant any permissions requested. This will beautifully format your spreadsheet.
7. Click the **Deploy** button > **New deployment**.
8. In the "Select type" gear icon, choose **Web app**.
9. Set the configuration to:
   - Execute as: **Me (career.maxray@gmail.com)**
   - Who has access: **Anyone**
10. Click **Deploy**.
11. Copy the **Web app URL** provided.
12. Add this URL to your Vercel Dashboard Environment Variables as `NEXT_PUBLIC_APPS_SCRIPT_URL` and redeploy.

---

## 2. Google Apps Script Code (`Code.gs`)

```javascript
/**
 * MaxRay Education - Lead Capture Webhook
 * Handles POST requests from the Next.js frontend and writes to a single Google Sheet.
 */

// Configuration
const SHEET_NAME = "All Leads";

// Branding
const BRAND_NAME = "MaxRay Education";
const BRAND_EMAIL = "career.maxray@gmail.com";

const HEADERS = [
  "Timestamp", "Lead ID", "Name", "Email", "Phone", "Current Status", 
  "10th Marks", "12th Stream", "12th Marks", "Exam Year", "Exam Score", 
  "Preferred Field", "Countries of Interest", "Lead Status", "Counsellor Notes"
];

function setupHeaders() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
  }
}

/**
 * Run this function manually ONE TIME from the Apps Script editor to format your sheets beautifully.
 */
function formatSheets() {
  setupHeaders();
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME);
  const lastCol = HEADERS.length;

  // 1. Style the Header Row (MaxRay Purple)
  const headerRange = sheet.getRange(1, 1, 1, lastCol);
  headerRange.setFontWeight("bold")
             .setBackground("#4b41e1")
             .setFontColor("#ffffff")
             .setHorizontalAlignment("center")
             .setVerticalAlignment("middle")
             .setWrap(true);
  
  // 2. Freeze Top Row and First 3 Columns
  sheet.setFrozenRows(1);
  sheet.setFrozenColumns(3); // Freeze Timestamp, ID, Name

  // 3. Add Status Dropdown for Lead Status
  const statusCol = HEADERS.indexOf("Lead Status") + 1; // 1-indexed
  const statusRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(["New Lead", "Contacted", "In Progress", "Closed - Won", "Closed - Lost"], true)
    .build();
  sheet.getRange(2, statusCol, 999, 1).setDataValidation(statusRule);

  // 4. Add Alternating Colors (Banding)
  sheet.getBandings().forEach(b => b.remove());
  const dataRange = sheet.getRange(2, 1, Math.max(sheet.getLastRow() - 1, 100), lastCol);
  dataRange.applyRowBanding(SpreadsheetApp.BandingTheme.LIGHT_GREY, false, false);
  
  // 5. Auto-resize columns
  sheet.autoResizeColumns(1, lastCol);
  
  // Set fixed width for Counsellor Notes
  const notesCol = HEADERS.indexOf("Counsellor Notes") + 1;
  sheet.setColumnWidth(notesCol, 300);
}

/**
 * Main Webhook Handler
 */
function doPost(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      setupHeaders();
      sheet = ss.getSheetByName(SHEET_NAME);
    }

    // Parse incoming JSON data
    let data;
    if (e && e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    } else {
      throw new Error("No data received");
    }

    const timestamp = new Date();
    const leadId = data.leadId || "MR-" + Date.now().toString().slice(-6);

    // Write to Sheet
    sheet.appendRow([
      timestamp,
      leadId,
      data.name || "",
      data.email || "",
      data.phone || "",
      data.currentStatus || "",
      data.marks10th || "",
      data.stream12th || "",
      data.marks12th || "",
      data.examYear || "",
      data.examScore || "",
      data.preferredField || "",
      data.countriesOfInterest || "",
      "New Lead", // Default Status
      ""          // Empty Notes
    ]);

    // Generate PDF and Email to Student (Skip if it's a test)
    const isTest = data.isTest || (data.name && data.name.includes("(Test)"));
    
    if (data.email && !isTest) {
      generateAndEmailReport(data, leadId);
    }

    return ContentService.createTextOutput(JSON.stringify({ 
      status: "success", 
      message: "Lead captured successfully",
      leadId: leadId
    }))
    .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ 
      status: "error", 
      message: error.toString()
    }))
    .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Generates an HTML report, converts to PDF, and emails it.
 */
function generateAndEmailReport(data, leadId) {
  const examLabel = data.stream12th === "PCB" ? "NEET" : data.stream12th === "PCM" ? "JEE" : null;
  const today = new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" });
  
  const htmlTemplate = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8" />
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif; color: #1c1b1f; background: #fff; }
  .page { max-width: 720px; margin: 0 auto; padding: 48px 40px; }
  .header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 3px solid #4b41e1; padding-bottom: 20px; margin-bottom: 32px; }
  .brand-name { font-size: 28px; font-weight: 800; color: #4b41e1; letter-spacing: -0.5px; }
  .brand-sub { color: #49454f; font-size: 13px; margin-top: 4px; }
  .header-right { text-align: right; }
  .header-right .lead-id { font-weight: 700; font-size: 14px; color: #4b41e1; }
  .header-right .date { font-size: 12px; color: #79747e; }
  .section-title { font-size: 16px; font-weight: 700; color: #4b41e1; margin-bottom: 16px; text-transform: uppercase; letter-spacing: 1px; border-left: 4px solid #4b41e1; padding-left: 12px; }
  table { width: 100%; border-collapse: collapse; margin-bottom: 32px; border: 1px solid #e6e0e9; border-radius: 8px; }
  td { padding: 14px 18px; border-bottom: 1px solid #e6e0e9; vertical-align: top; }
  .label { font-size: 10px; text-transform: uppercase; letter-spacing: 1.5px; font-weight: 700; color: #79747e; }
  .value { font-size: 15px; font-weight: 600; color: #1c1b1f; margin-top: 4px; }
  .steps-title { font-size: 16px; font-weight: 700; color: #4b41e1; margin-bottom: 12px; text-transform: uppercase; letter-spacing: 1px; border-left: 4px solid #4b41e1; padding-left: 12px; }
  ol { margin: 0 0 32px 0; padding: 0; list-style: none; counter-reset: s; }
  ol li { counter-increment: s; padding: 12px 18px 12px 56px; position: relative; font-size: 14px; color: #49454f; border-bottom: 1px solid #f3f0f2; }
  ol li::before { content: counter(s); position: absolute; left: 16px; top: 50%; transform: translateY(-50%); width: 26px; height: 26px; background: #4b41e1; color: #fff; border-radius: 50%; text-align: center; line-height: 26px; font-weight: 700; font-size: 12px; }
  .footer { margin-top: 40px; padding: 24px; background: #f3f0f2; border-radius: 12px; text-align: center; }
  .footer p { font-size: 11px; color: #79747e; line-height: 1.8; }
  .brand { font-weight: 700; color: #4b41e1; }
  .conf { text-align: center; margin-top: 16px; font-size: 10px; color: #aeaaae; text-transform: uppercase; letter-spacing: 2px; }
</style>
</head>
<body>
<div class="page">
  <div class="header">
    <div>
      <div class="brand-name">MaxRay Education</div>
      <div class="brand-sub">Career Assessment Report</div>
    </div>
    <div class="header-right">
      <div class="lead-id">${leadId}</div>
      <div class="date">${today}</div>
    </div>
  </div>

  <div class="section-title">Student Profile</div>
  <table>
    <tr><td><div class="label">Full Name</div><div class="value">${data.name || '—'}</div></td><td><div class="label">Email</div><div class="value">${data.email || '—'}</div></td></tr>
    <tr><td><div class="label">Phone / WhatsApp</div><div class="value">${data.phone || '—'}</div></td><td><div class="label">Current Status</div><div class="value">${data.currentStatus || '—'}</div></td></tr>
  </table>

  <div class="section-title">Academic Details</div>
  <table>
    <tr><td><div class="label">10th Marks</div><div class="value">${data.marks10th || '—'}</div></td><td><div class="label">12th Stream</div><div class="value">${data.stream12th || '—'}</div></td></tr>
    <tr><td><div class="label">12th Marks</div><div class="value">${data.marks12th || 'Appearing'}</div></td><td><div class="label">${examLabel ? examLabel + ' Year' : 'Entrance Exam'}</div><div class="value">${examLabel ? (data.examYear || '—') : 'N/A'}</div></td></tr>
    ${examLabel ? '<tr><td colspan="2"><div class="label">' + examLabel + ' Score</div><div class="value">' + (data.examScore || '—') + '</div></td></tr>' : ''}
  </table>

  <div class="section-title">Preferences</div>
  <table>
    <tr><td><div class="label">Preferred Career Field</div><div class="value">${data.preferredField || 'Not Specified'}</div></td><td><div class="label">Country Preference</div><div class="value">${data.countriesOfInterest || 'Not Specified'}</div></td></tr>
  </table>

  <div class="steps-title">What Happens Next</div>
  <ol>
    <li>Your profile is now under review by a MaxRay senior counsellor.</li>
    <li>You will receive a call within 24 hours to discuss your career roadmap.</li>
    <li>Please keep your original marksheets ready for the consultation.</li>
    <li>After the call, you will receive a detailed, personalised action plan via email.</li>
  </ol>

  <div class="footer">
    <p>This is a preliminary report based on your self-reported assessment inputs.</p>
    <p>For a comprehensive evaluation, a personal consultation is recommended.</p>
    <p style="margin-top: 12px;">&copy; ${new Date().getFullYear()} <span class="brand">MaxRay Education</span> &middot; career.maxray@gmail.com</p>
  </div>
  <div class="conf">Confidential — For Student Use Only</div>
</div>
</body>
</html>
  `;

  const blob = Utilities.newBlob(htmlTemplate, 'text/html', 'MaxRay_Career_Profile.html');
  const pdf = blob.getAs('application/pdf').setName('MaxRay_Report_' + leadId + '.pdf');

  const emailBody = 'Hi ' + data.name + ',\n\nThank you for completing your career assessment with ' + BRAND_NAME + '. \n\nYour Lead ID is ' + leadId + '.\n\nAttached is your preliminary career report. One of our senior counsellors will review your profile and reach out to you on ' + data.phone + ' within 24 hours to discuss your roadmap.\n\nBest Regards,\nTeam MaxRay';

  MailApp.sendEmail({
    to: data.email,
    subject: 'Your Career Roadmap - ' + BRAND_NAME + ' (ID: ' + leadId + ')',
    body: emailBody,
    attachments: [pdf]
  });
}

function doOptions(e) {
  return ContentService.createTextOutput("")
    .setMimeType(ContentService.MimeType.TEXT);
}
```
