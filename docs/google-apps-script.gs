/**
 * Viskal End Year Party — Google Apps Script RSVP Webhook
 *
 * Setup:
 * 1. Create a new Google Sheet for RSVP responses.
 * 2. Open Extensions -> Apps Script.
 * 3. Replace the default code with this file.
 * 4. Click Deploy -> New deployment -> Type: "Web app".
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Authorize and copy the Web App URL into `.env.local` as `GOOGLE_SHEETS_WEBHOOK_URL`.
 */

const SHEET_NAME = "RSVP";
const HEADERS = [
  "Submitted At",
  "Name",
  "Attendance",
  "Notes",
  "Submission ID",
];

function getOrCreateSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function hasSubmissionId(sheet, submissionId) {
  if (!submissionId) return false;
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return false;
  const values = sheet.getRange(2, 5, lastRow - 1, 1).getValues();
  for (let i = 0; i < values.length; i++) {
    if (String(values[i][0]).trim() === submissionId) {
      return true;
    }
  }
  return false;
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet() {
  return jsonResponse({
    ok: true,
    service: "Viskal End Year Party RSVP Webhook",
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    const raw =
      e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    const fullName = String(data.fullName || "").trim();
    const attendance = data.attendance === "no" ? "Not Attending" : "Attending";
    const notes = String(data.notes || "").trim();
    const submissionId = String(data.submissionId || "").trim();

    if (!fullName) {
      return jsonResponse({
        ok: false,
        message: "Name is required.",
      });
    }

    if (data.attendance === "no" && notes.length < 3) {
      return jsonResponse({
        ok: false,
        message: "A note is required when not attending.",
      });
    }

    const sheet = getOrCreateSheet();

    // Prevent duplicate rows from rapid retries or double clicks
    if (hasSubmissionId(sheet, submissionId)) {
      return jsonResponse({
        ok: true,
        duplicate: true,
        message: "RSVP already recorded.",
      });
    }

    sheet.appendRow([
      data.submittedAt || new Date().toISOString(),
      fullName,
      attendance,
      notes,
      submissionId,
    ]);

    return jsonResponse({
      ok: true,
      message: "RSVP saved",
      row: sheet.getLastRow(),
    });
  } catch (err) {
    return jsonResponse({
      ok: false,
      message: err && err.message ? err.message : "Unknown error",
    });
  } finally {
    lock.releaseLock();
  }
}
