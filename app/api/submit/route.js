import { google } from "googleapis";

export const runtime = "nodejs";

function getSheetsClient() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  const auth = new google.auth.JWT({
    email,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  return google.sheets({ version: "v4", auth });
}

export async function POST(request) {
  const body = await request.json();

  if (!body.consent || !body.fullName?.trim()) {
    return Response.json(
      { error: "Consent and full name are required." },
      { status: 400 }
    );
  }

  const phone = body.phone?.trim();

  const row = [
    new Date().toISOString(), // Timestamp
    body.fullName?.trim() ?? "", // Full Name
    phone ? `'${phone}` : "", // Phone Number (leading ' forces text, keeps leading 0/+)
    body.email?.trim() ?? "", // Email Address
    body.city?.trim() ?? "", // City
    body.suburb?.trim() ?? "", // Suburb
    body.contactMethod ?? "", // Preferred Contact Method
    body.vehicleAccess ?? "", // Vehicle Access
    body.storageCapacity ?? "", // Storage Capacity
    body.sendingMethod ?? "", // Sending Method
    body.availability ?? "", // Availability
    body.updatesOptIn ? "TRUE" : "FALSE", // Updates Opt-in (Y/N)
    "", // WhatsApp Group Assigned (filled in manually)
  ];

  try {
    const sheets = getSheetsClient();
    await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEET_ID,
      range: "Sheet1!A:M",
      valueInputOption: "USER_ENTERED",
      requestBody: { values: [row] },
    });

    return Response.json({ ok: true });
  } catch (err) {
    console.error("Failed to append to Google Sheet:", err);
    return Response.json(
      { error: "Failed to record submission." },
      { status: 500 }
    );
  }
}
