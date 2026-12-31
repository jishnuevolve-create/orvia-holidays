/**
 * Saves website enquiries to a Google Sheet.
 * 1. In the sheet: Extensions > Apps Script, paste this file, save.
 * 2. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 * 3. Put the web app URL in ENQUIRY_WEBHOOK_URL. Treat it as a secret.
 */
const COLUMNS = [
  'receivedAt', 'status', 'name', 'phone', 'email', 'destination', 'service', 'travellers',
  'travelDate', 'appointmentDate', 'appointmentTime', 'timezone', 'message', 'id',
];

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const lock = LockService.getScriptLock();
  lock.waitLock(8000);
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(COLUMNS);
    // The apostrophe keeps text as text, so nobody can submit a formula.
    sheet.appendRow(COLUMNS.map((key) => "'" + (data[key] || '')));
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
