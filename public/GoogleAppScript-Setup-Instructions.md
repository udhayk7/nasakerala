# NASA Space Apps Kerala - Web3Forms to Google Sheets

This document provides step-by-step instructions for setting up the Google Apps Script that will automatically transfer registration data from Web3Forms emails to Google Sheets.

## Step 1: Create Google Sheets

1. Go to [Google Sheets](https://sheets.google.com) and create two new spreadsheets:
   - Name the first one: **NASA Space Apps Kerala - Pala Registrations**
   - Name the second one: **NASA Space Apps Kerala - Kannur Registrations**

2. In each spreadsheet, add the following column headers in row 1:
   - Timestamp
   - First Name
   - Last Name
   - Email
   - Phone
   - Institution
   - Team Size
   - Experience Level
   - Why Participate
   - Terms Accepted

## Step 2: Get Sheet IDs

1. Open your Pala registrations spreadsheet
2. Look at the URL in your browser. It will look something like:
   `https://docs.google.com/spreadsheets/d/1ABC123_YOUR_SHEET_ID_HERE/edit`
3. Copy the long string between `/d/` and `/edit` - this is your Pala Sheet ID
4. Repeat for the Kannur registrations spreadsheet

## Step 3: Create Google Apps Script

1. Go to [Google Apps Script](https://script.google.com)
2. Click **+ New Project** to create a new script
3. Delete any default code in the editor
4. Copy and paste the entire script from `GoogleAppScript-FormToSheets.js` into the editor
5. Replace these values at the top of the script:
   ```javascript
   const PALA_SHEET_ID = 'your_pala_sheet_id_here';
   const KANNUR_SHEET_ID = 'your_kannur_sheet_id_here';
   ```
   with your actual Sheet IDs from Step 2

6. Click **File > Save** and give your project a name (e.g., "NASA Space Apps Kerala Form Processor")

## Step 4: Set Up Email Access

1. In the Apps Script editor, click **Run > setupSheets** to run the setup function
2. You'll be prompted to authorize the script - follow the authorization steps
3. If you get any errors, check that your Sheet IDs are correct

## Step 5: Set Up Automatic Triggers

1. In the Apps Script editor, click on the clock icon (⏰) in the left sidebar to open the Triggers page
2. Click **+ Add Trigger**
3. Configure the trigger:
   - Choose function to run: `processEmails`
   - Select event source: `Time-driven`
   - Select type of time: `Hour timer`
   - Select hour interval: `Every 1 hour` (or your preferred frequency)
4. Click **Save**

## Step 6: Test the Script

1. Submit a test registration form on your website for both Pala and Kannur locations
2. Wait for the Web3Forms emails to arrive in your inbox
3. In the Apps Script editor, click **Run > testProcessSingleEmail**
4. Check your Google Sheets to verify that the data was added correctly

## How It Works

1. When someone submits a registration form on your website, Web3Forms sends an email to your specified email address
2. The Google Apps Script runs automatically on the schedule you set
3. It searches your Gmail for emails from Web3Forms with "NASA Space Apps Kerala" in the subject
4. It determines whether the registration is for Pala or Kannur based on the subject line
5. It extracts the form data and adds it to the appropriate Google Sheet
6. It labels the email as "Processed" so it won't be processed again

## Troubleshooting

- **No data in sheets**: Make sure the email subject contains "NASA Space Apps Kerala - PALA REGISTRATION" or "NASA Space Apps Kerala - KANNUR REGISTRATION"
- **Script errors**: Check the Execution logs in Apps Script for details
- **Missing data**: Verify that the field names in the email match what the script is looking for

## Additional Notes

- The script only processes emails from the last 30 days by default. You can change this by modifying the `DAYS_TO_SEARCH` variable
- The script adds a "Processed" label to emails it has already handled
- You can run `setupSheets()` function manually if you need to recreate the sheets