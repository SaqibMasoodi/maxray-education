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
        <p style="margin: 5px 0; color: #49454f;">Career Assessment Summary | Lead ID: ${leadId}</p>
      </div>
      
      <h2 style="color: #4b41e1;">Student Profile</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
        <tr><td style="padding: 10px; border-bottom: 1px solid #e6e0e9; font-weight: bold;">Name</td><td style="padding: 10px; border-bottom: 1px solid #e6e0e9;">${data.name}</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid #e6e0e9; font-weight: bold;">Stream</td><td style="padding: 10px; border-bottom: 1px solid #e6e0e9;">${data.stream12th}</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid #e6e0e9; font-weight: bold;">Current Status</td><td style="padding: 10px; border-bottom: 1px solid #e6e0e9;">${data.currentStatus}</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid #e6e0e9; font-weight: bold;">Preferred Field</td><td style="padding: 10px; border-bottom: 1px solid #e6e0e9;">${data.preferredField}</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid #e6e0e9; font-weight: bold;">Country Preference</td><td style="padding: 10px; border-bottom: 1px solid #e6e0e9;">${data.countriesOfInterest || 'Not Specified'}</td></tr>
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
