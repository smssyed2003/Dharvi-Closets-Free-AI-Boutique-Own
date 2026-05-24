# n8n Workflows for Dharvi Closets

This folder contains guidance and a sample workflow outline you can import into n8n (self-host or free-tier cloud) to capture customer inquiries, save them to Google Sheets, and send admin email notifications.

Recommended nodes:
- Webhook (receive inquiry from Next.js API)
- Google Sheets (append row)
- SMTP / Gmail (send admin notification)
- HTTP Request (optional: call Supabase REST to store inquiry)

Sample Webhook -> Google Sheets outline (configure in n8n):

1. Webhook (POST)
   - Path: /webhook/dharvi-inquiry
   - Accepts JSON payload with fields: customer_name, customer_phone, customer_email, product_id, product_name, size, color, quantity, price, message

2. Google Sheets (Append)
   - Authentication: Google OAuth
   - Spreadsheet ID: <your-sheet-id>
   - Sheet name: Inquiries
   - Map columns: Timestamp, customer_name, customer_phone, customer_email, product_id, product_name, size, color, quantity, price, message

3. SMTP (Gmail)
   - Send an email to the admin with inquiry details.

Export / import:
- Build the workflow in the n8n UI, then export the workflow JSON for backup or sharing.
- Use n8n's credentials system to securely store Gmail and Google credentials (do NOT commit credentials to this repo).

If you'd like, I can generate a ready-to-import n8n JSON workflow with placeholders you can fill in. Tell me if you want that.
