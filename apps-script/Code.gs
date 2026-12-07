/**
 * Wink Brow Bar Pakistan — form submissions → Google Sheet
 *
 * Setup:
 * 1. Create a Google Sheet → Extensions → Apps Script → paste this file.
 * 2. Create a Drive folder for CVs, copy its ID into CV_FOLDER_ID.
 * 3. Deploy → New deployment → Web app
 *      Execute as: Me   |   Who has access: Anyone
 * 4. Copy the /exec URL into the React app's .env as VITE_SHEETS_URL.
 * After editing this script: Deploy → Manage deployments → Edit → New version.
 */

const CV_FOLDER_ID = 'PASTE_DRIVE_FOLDER_ID_HERE';
const NOTIFY_EMAIL = ''; // optional: e.g. 'team@winkbrowbar.com' to get an email per submission

// Keys must match `id` and field `name`s in src/data/forms.js
const FORMS = {
  vip: {
    sheet: 'VIP List',
    fields: [
      ['fullName', 'First & Last Name'],
      ['whatsapp', 'WhatsApp'],
      ['email', 'Email'],
      ['service', 'Service of Interest'],
      ['area', 'Residential Area'],
      ['marketingConsent', 'Marketing Consent'],
    ],
  },
  careers: {
    sheet: 'Careers',
    fields: [
      ['fullName', 'First & Last Name'],
      ['whatsapp', 'WhatsApp'],
      ['email', 'Email'],
      ['experience', 'Years of Experience'],
      ['cv', 'CV'],
    ],
  },
  collab: {
    sheet: 'Collaborations',
    fields: [
      ['fullName', 'First & Last Name'],
      ['whatsapp', 'WhatsApp'],
      ['email', 'Email'],
      ['purchaseType', 'Type of Purchase'],
      ['company', 'Company'],
      ['brand', 'Brand'],
      ['instagram', 'IG Handle'],
      ['tiktok', 'TikTok Handle'],
    ],
  },
};

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXT = /\.(pdf|docx?)$/i;

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const data = JSON.parse(e.postData.contents);
    const cfg = FORMS[data.form];
    if (!cfg) throw new Error('Unknown form');
    if (data.website) return json({ ok: true }); // honeypot filled = bot

    if (data.cv && typeof data.cv === 'object') data.cv = saveFile(data.cv, data.fullName);

    const sheet = getSheet(cfg);
    const row = [new Date()].concat(cfg.fields.map(([key]) => clean(data[key])), clean(data.page));
    sheet.appendRow(row);

    if (NOTIFY_EMAIL) {
      const body = cfg.fields.map(([k, label]) => label + ': ' + (data[k] === undefined ? '' : data[k])).join('\n');
      MailApp.sendEmail(NOTIFY_EMAIL, 'New ' + cfg.sheet + ' submission — Wink Islamabad', body);
    }
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err && err.message || err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return json({ ok: true, service: 'wink-pk-forms' });
}

function getSheet(cfg) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(cfg.sheet);
  if (!sh) sh = ss.insertSheet(cfg.sheet);
  if (sh.getLastRow() === 0) {
    sh.appendRow(['Timestamp'].concat(cfg.fields.map(([, label]) => label), 'Page'));
    sh.getRange(1, 1, 1, sh.getLastColumn()).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

function saveFile(file, owner) {
  if (!file.data || !file.name) throw new Error('Invalid file');
  if (!ALLOWED_EXT.test(file.name)) throw new Error('File type not allowed');
  const bytes = Utilities.base64Decode(file.data);
  if (bytes.length > MAX_FILE_BYTES) throw new Error('File too large');
  const name = (owner || 'Applicant').replace(/[^\w\s-]/g, '') + ' — ' + file.name;
  const blob = Utilities.newBlob(bytes, file.type, name);
  const saved = DriveApp.getFolderById(CV_FOLDER_ID).createFile(blob);
  return saved.getUrl(); // folder stays private; only people with folder access can open it
}

// Stringify + stop spreadsheet formula injection (also keeps "+92…" as text)
function clean(v) {
  if (v === undefined || v === null) return '';
  if (typeof v === 'boolean') return v ? 'Yes' : 'No';
  let s = String(v).trim().slice(0, 1000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
