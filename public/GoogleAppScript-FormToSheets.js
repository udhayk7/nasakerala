/**
 * NASA Space Apps Kerala - Web3Forms to Google Sheets
 * 
 * This Google Apps Script pulls form submissions from Web3Forms emails
 * and adds them to separate Google Sheets for Pala and Kannur registrations.
 * 
 * SETUP INSTRUCTIONS:
 * 1. Create two Google Sheets:
 *    - "NASA Space Apps Kerala - Pala Registrations"
 *    - "NASA Space Apps Kerala - Kannur Registrations"
 * 
 * 2. In each sheet, create these headers in row 1:
 *    - Timestamp
 *    - First Name
 *    - Last Name
 *    - Email
 *    - Phone
 *    - Institution
 *    - Team Size
 *    - Experience Level
 *    - Why Participate
 *    - Terms Accepted
 * 
 * 3. Go to https://script.google.com/ and create a new project
 * 
 * 4. Copy and paste this entire script
 * 
 * 5. Replace the PALA_SHEET_ID and KANNUR_SHEET_ID variables with your actual Google Sheet IDs
 *    (You can find the ID in the URL of your Google Sheet:
 *     https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID_HERE/edit)
 * 
 * 6. Set up a time-based trigger to run this script automatically:
 *    - Click on "Triggers" in the left sidebar
 *    - Click "+ Add Trigger"
 *    - Choose "processEmails" as the function to run
 *    - Set "Select event source" to "Time-driven"
 *    - Set frequency (e.g., "Hour timer" and "Every hour")
 *    - Save
 * 
 * 7. Run the script manually once to authorize it
 */

// CONFIGURATION - REPLACE THESE WITH YOUR ACTUAL SHEET IDs
const PALA_SHEET_ID = 'your_pala_sheet_id_here';
const KANNUR_SHEET_ID = 'your_kannur_sheet_id_here';

// Email search parameters
const SEARCH_QUERY = 'from:form@web3forms.com subject:"NASA Space Apps Kerala"';
const DAYS_TO_SEARCH = 30; // How many days back to search for emails

/**
 * Main function to process emails and add data to sheets
 */
function processEmails() {
  // Get emails matching our search criteria
  const threads = GmailApp.search(SEARCH_QUERY, 0, 100);
  
  // Get the date for filtering
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - DAYS_TO_SEARCH);
  
  // Process each thread
  for (let i = 0; i < threads.length; i++) {
    const thread = threads[i];
    const messages = thread.getMessages();
    
    for (let j = 0; j < messages.length; j++) {
      const message = messages[j];
      const messageDate = message.getDate();
      
      // Skip messages older than our cutoff date
      if (messageDate < cutoffDate) continue;
      
      // Skip messages we've already processed (check for label)
      if (hasLabel(thread, "Processed")) continue;
      
      const subject = message.getSubject();
      const body = message.getPlainBody();
      
      // Determine which location this submission is for
      if (subject.includes("PALA REGISTRATION")) {
        processRegistration(body, PALA_SHEET_ID);
      } else if (subject.includes("KANNUR REGISTRATION")) {
        processRegistration(body, KANNUR_SHEET_ID);
      }
      
      // Mark as processed
      markAsProcessed(thread);
    }
  }
}

/**
 * Process a registration email and add data to the appropriate sheet
 */
function processRegistration(emailBody, sheetId) {
  try {
    // Extract form data from email body
    const formData = extractFormData(emailBody);
    if (!formData) return;
    
    // Add timestamp
    formData.timestamp = new Date().toISOString();
    
    // Get the sheet and append the data
    const sheet = SpreadsheetApp.openById(sheetId).getSheetByName('Registrations');
    if (!sheet) {
      Logger.log('Sheet not found. Creating new sheet named "Registrations"');
      const ss = SpreadsheetApp.openById(sheetId);
      const newSheet = ss.insertSheet('Registrations');
      
      // Add headers
      newSheet.appendRow([
        'Timestamp', 
        'First Name', 
        'Last Name', 
        'Email', 
        'Phone', 
        'Institution', 
        'Team Size', 
        'Experience Level', 
        'Why Participate',
        'Terms Accepted'
      ]);
      
      // Add data
      appendFormDataToSheet(formData, newSheet);
    } else {
      appendFormDataToSheet(formData, sheet);
    }
    
    Logger.log('Registration processed successfully');
    return true;
  } catch (error) {
    Logger.log('Error processing registration: ' + error);
    return false;
  }
}

/**
 * Extract form data from the email body
 */
function extractFormData(emailBody) {
  try {
    const formData = {};
    
    // Extract form fields
    formData.first_name = extractField(emailBody, 'first_name');
    formData.last_name = extractField(emailBody, 'last_name');
    formData.email = extractField(emailBody, 'email');
    formData.phone = extractField(emailBody, 'phone');
    formData.institution = extractField(emailBody, 'institution');
    formData.team_size = extractField(emailBody, 'team_size');
    formData.experience_level = extractField(emailBody, 'experience_level');
    formData.why_participate = extractField(emailBody, 'why_participate');
    formData.terms_accepted = extractField(emailBody, 'terms_accepted') || 'Yes';
    
    return formData;
  } catch (error) {
    Logger.log('Error extracting form data: ' + error);
    return null;
  }
}

/**
 * Extract a specific field value from the email body
 */
function extractField(body, fieldName) {
  const regex = new RegExp(fieldName + ':\\s*([^\\n]+)', 'i');
  const match = body.match(regex);
  return match ? match[1].trim() : '';
}

/**
 * Append form data to the specified sheet
 */
function appendFormDataToSheet(formData, sheet) {
  sheet.appendRow([
    formData.timestamp,
    formData.first_name,
    formData.last_name,
    formData.email,
    formData.phone,
    formData.institution,
    formData.team_size,
    formData.experience_level,
    formData.why_participate,
    formData.terms_accepted
  ]);
}

/**
 * Check if a thread has a specific label
 */
function hasLabel(thread, labelName) {
  const labels = thread.getLabels();
  for (let i = 0; i < labels.length; i++) {
    if (labels[i].getName() === labelName) {
      return true;
    }
  }
  return false;
}

/**
 * Mark a thread as processed by adding a label
 */
function markAsProcessed(thread) {
  // Get or create the "Processed" label
  let processedLabel = GmailApp.getUserLabelByName("Processed");
  if (!processedLabel) {
    processedLabel = GmailApp.createLabel("Processed");
  }
  
  // Add the label to the thread
  thread.addLabel(processedLabel);
}

/**
 * Create the necessary sheets if they don't exist
 * This is useful for initial setup
 */
function setupSheets() {
  // Setup Pala sheet
  try {
    const palaSheet = SpreadsheetApp.openById(PALA_SHEET_ID);
    let registrationsSheet = palaSheet.getSheetByName('Registrations');
    
    if (!registrationsSheet) {
      registrationsSheet = palaSheet.insertSheet('Registrations');
      registrationsSheet.appendRow([
        'Timestamp', 
        'First Name', 
        'Last Name', 
        'Email', 
        'Phone', 
        'Institution', 
        'Team Size', 
        'Experience Level', 
        'Why Participate',
        'Terms Accepted'
      ]);
      Logger.log('Created Pala Registrations sheet');
    }
  } catch (error) {
    Logger.log('Error setting up Pala sheet: ' + error);
  }
  
  // Setup Kannur sheet
  try {
    const kannurSheet = SpreadsheetApp.openById(KANNUR_SHEET_ID);
    let registrationsSheet = kannurSheet.getSheetByName('Registrations');
    
    if (!registrationsSheet) {
      registrationsSheet = kannurSheet.insertSheet('Registrations');
      registrationsSheet.appendRow([
        'Timestamp', 
        'First Name', 
        'Last Name', 
        'Email', 
        'Phone', 
        'Institution', 
        'Team Size', 
        'Experience Level', 
        'Why Participate',
        'Terms Accepted'
      ]);
      Logger.log('Created Kannur Registrations sheet');
    }
  } catch (error) {
    Logger.log('Error setting up Kannur sheet: ' + error);
  }
  
  Logger.log('Setup complete');
}

/**
 * Test function to manually process a single email
 * Useful for debugging
 */
function testProcessSingleEmail() {
  const threads = GmailApp.search(SEARCH_QUERY, 0, 1);
  if (threads.length > 0) {
    const messages = threads[0].getMessages();
    if (messages.length > 0) {
      const message = messages[0];
      const subject = message.getSubject();
      const body = message.getPlainBody();
      
      Logger.log('Processing email: ' + subject);
      
      if (subject.includes("PALA REGISTRATION")) {
        processRegistration(body, PALA_SHEET_ID);
      } else if (subject.includes("KANNUR REGISTRATION")) {
        processRegistration(body, KANNUR_SHEET_ID);
      } else {
        Logger.log('Email does not match any location');
      }
    }
  } else {
    Logger.log('No matching emails found');
  }
}