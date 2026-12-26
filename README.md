# Sahm | سهم

A simple order tracker for Instagram and small online shops.
See who ordered, who paid and what has shipped.

**Live app:** https://shop-orders-lyart.vercel.app

## Features
- Sign in with Google and set your store name
- Add, edit and delete orders with quantity, delivery fee and notes
- Dashboard: today's sales, unpaid amount and orders to ship
- Search and quick filters (All, Unpaid, Preparing, Shipped)
- Call customers or send a WhatsApp order confirmation
- Orders saved to a Google Sheet in the owner's Drive
- Arabic (right-to-left) and English
- Installable on phones (PWA)

## Built with
HTML, CSS and JavaScript (no framework or build step),
Google Identity Services, Drive API and Sheets API, hosted on Vercel.

## Run your own copy
1. In Google Cloud, enable the **Google Drive API** and **Google Sheets API**.
2. Create an OAuth **Web application** client with the `drive.file` scope.
3. Add your site's address to **Authorized JavaScript origins**.
4. Replace `CLIENT_ID` in `script.js` with your client ID.
5. Deploy the files to any HTTPS static host.

## Privacy
The app has no database of its own. Orders are stored in the user's
Google Drive, and it can access only files it created or that the user
opened with it. A short-lived sign-in token is kept in the browser.
