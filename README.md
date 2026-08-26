# Travel Unbounded

## Overview

Travel Unbounded is a small travel company website where visitors can browse curated destinations and submit a trip enquiry.

## Features

- Responsive home, destinations, about, and contact pages
- Data-driven destination cards and enquiry links
- Destination preselection from enquiry links
- Responsive navigation with a mobile menu
- Client-side and server-side enquiry validation
- Loading, success, validation-error, and server-error states
- Enquiries stored in MongoDB Atlas through a Next.js Route Handler

## Tech Stack

- Next.js 16 App Router
- React
- MongoDB Atlas
- Mongoose
- JavaScript

Tailwind CSS is not used in this project. The UI uses a small global CSS file.

## Project Structure

- `app/`: App Router pages, global styles, and the enquiry API route
- `components/`: Reusable navigation, hero, destination, footer, and form components
- `data/`: Destination data used by the pages and API validation
- `lib/`: Cached MongoDB connection helper
- `models/`: Mongoose schemas
- `public/`: Static assets

## Environment Variables

Create `.env.local` in the project root and add your MongoDB Atlas connection string:

```env
MONGODB_URI=your_mongodb_connection_string
```

Never commit `.env.local` or any file containing real credentials.

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open `http://localhost:3000` in a browser.

## API

### `POST /api/enquiry`

Request body:

```json
{
	"name": "Test User",
	"email": "test@example.com",
	"phone": "+1 555 123 4567",
	"destination": "Kerala",
	"travelDate": "2027-06-15",
	"message": "I would like a relaxed cultural itinerary."
}
```

Successful requests return HTTP `201` with a success message and enquiry ID. Invalid requests return HTTP `400`; unexpected server or database errors return HTTP `500`.

## Validation

Required fields, email, phone, destination, and travel date are checked in the browser before submission. The API and Mongoose model validate the data again on the server. Travel dates must be valid calendar dates and cannot be in the past.

## Database

Valid enquiries are stored in MongoDB Atlas using Mongoose. The connection helper caches the connection and pending connection promise for Next.js development reloads.
# Travel Unbounded

Next.js travel website starter structure.

## Getting started

```bash
npm install
npm run dev
```

Add the MongoDB connection string to `.env.local` when database features are implemented.
