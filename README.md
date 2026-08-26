# Travel Unbounded

Travel Unbounded is a simple and welcoming travel planning website. It helps a visitor discover beautiful places, understand the idea behind the travel service, and send a personal trip enquiry.

The aim is to make travel feel personal. Instead of showing only a fixed package, the website allows a person to share where they want to go, when they want to travel, and what kind of experience they are imagining. The travel team can then use those details to plan the next conversation.

The project is made with a clean and responsive design, so it works comfortably on laptop, tablet, and mobile screen. The language and layout are kept warm and easy to understand, just like starting a genuine conversation about a trip.

## Live Website

Visit the deployed website here:

**[Travel Unbounded live website](https://travel-unbounded-sooty.vercel.app/)**

## What The Website Does

- Shows a beautiful welcome section with changing destination images.
- Displays handpicked Indian and international destinations.
- Gives a short and clear explanation about the travel company.
- Allows a visitor to send a trip enquiry from the Contact page.
- Pre-fills the selected destination when a visitor clicks **Enquire now** on a destination card.
- Checks the enquiry details before sending them.
- Saves valid enquiries in MongoDB Atlas.
- Shows clear messages while an enquiry is loading, completed, or unsuccessful.
- Works with a mobile navigation menu as well as a desktop navigation menu.

## Destinations Included

The website currently includes the following places:

**India:** Kerala, Himachal Pradesh, Ladakh, Andaman, and Goa.

**International:** Kenya, Vietnam, Tanzania, Iceland, and Sri Lanka.

The destination list is kept in one place in the project. This makes it easy to add, remove, or update a destination later.

## Website Pages And UI Explanation

### Home page

The Home page is the first introduction to Travel Unbounded. It has a large image area that changes between selected destinations. The main button, **Plan your trip**, takes the visitor directly to the enquiry form.

Below the welcome area, a few featured destinations are shown. There is also a short section inviting the visitor to share their travel idea.

### Destinations page

This page shows all available destinations. They are divided into two easy groups: Indian destinations and International destinations.

Each destination card includes an image, place name, country, short description, and an **Enquire now** link. When the link is selected, the Contact page already knows which destination the visitor chose. This saves time and avoids asking the visitor to enter the same information again.

### About page

The About page explains the thinking behind the project. It tells visitors that the service focuses on listening to the traveller, going beyond the usual tourist places, and making considered travel choices.

### Contact page

The Contact page has the trip enquiry form. A visitor can enter their name, email, phone number, travel region, destination, travel date, and optional travel notes. After submission, the visitor sees a success message or a simple explanation of what needs to be corrected.

### Navigation and footer

The top navigation gives access to Home, Destinations, About, Contact, and Plan your trip. On a small screen, the links open through a menu button. The footer repeats the important links and gives an email contact option.

## Simple Project Architecture

The project follows a straightforward flow:

1. A visitor opens a page in the browser.
2. The page uses reusable parts such as the navigation bar, footer, hero area, destination card, and enquiry form.
3. Destination information comes from the central destination data file, so the same names are used in the cards and in the enquiry form.
4. When the visitor submits the form, the browser first checks the basic details and then sends the information to the enquiry API.
5. The API checks the information once again on the server. This second check is important because browser checks alone cannot be trusted.
6. After the details are accepted, the API connects to MongoDB Atlas and saves the enquiry.
7. The website sends a clear result back to the visitor.

In simple words, the page is the visible part, the API is the messenger that receives the form, and MongoDB is the secure place where the enquiry is kept. The reusable components prevent the same UI code from being written again and again.

## Main Project Folders

```text
app/          Website pages and the enquiry API route
components/   Reusable UI parts such as Navbar, Footer, Hero, and BookingForm
data/         The list of destinations used by the website
lib/           MongoDB connection helper
models/       The rules for how an enquiry is stored
public/        Images and other public website files
```

## Tools Used

- **Next.js:** Runs the website and its server-side API route.
- **React:** Builds the interactive parts of the pages and form.
- **MongoDB Atlas:** Stores visitor enquiries online.
- **Mongoose:** Helps the application communicate with MongoDB and follow enquiry rules.
- **JavaScript:** Used for the website behaviour and server logic.
- **CSS:** Used for the visual design and responsive layout. Tailwind CSS is not used.

## Requirements For A New Computer

Before setting up the project on another local device, install:

- Node.js version 18.18 or newer. The current Node.js LTS version is recommended.
- npm, which normally comes together with Node.js.
- Git, if the project will be downloaded from GitHub.
- A MongoDB Atlas account and a database connection string for enquiry storage.

To check Node.js and npm after installation:

```bash
node --version
npm --version
```

## Setup On Another Local Device

### 1. Download the project

Open PowerShell, Command Prompt, or a terminal and run:

```bash
git clone https://github.com/Kishore-83096/TravelUnbounded.git
cd TravelUnbounded
```

If the project folder is already available, simply open that folder in VS Code and continue with the next step.

### 2. Install the project packages

Run this inside the project folder:

```bash
npm install
```

This reads `package.json` and downloads the packages needed by the website.

### 3. Add the database setting

Create a new file named `.env.local` in the main project folder. Add this line:

```env
MONGODB_URI=your_mongodb_atlas_connection_string
```

The ready-made `.env.example` file shows the name of the setting. Replace the sample value with your own MongoDB Atlas connection string.

Do not share this connection string publicly. Do not commit `.env.local` to GitHub. The file is already intended to stay private.

### 4. Start the website

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in the browser. To test the enquiry form properly, MongoDB must be reachable and the `MONGODB_URI` value must be correct.

### 5. Stop the website

In the terminal where the website is running, press `Ctrl + C`.

## Available npm Commands

```bash
npm run dev      # Start the local development website
npm run build    # Create a production build and check the project
npm run start    # Run the already-created production build
```

Before deployment, it is good practice to run:

```bash
npm run build
```

## API Documentation

The project has one API endpoint. It is used by the enquiry form.

### Submit an enquiry

```text
POST /api/enquiry
```

The full local URL is `http://localhost:3000/api/enquiry`. On the deployed website, replace the local address with the deployed website address.

### Request headers

```http
Content-Type: application/json
```

### Request body

```json
{
	"name": "Jaya Kumar",
	"email": "traveller@example.com",
	"phone": "+919876543210",
	"destination": "Kerala",
	"destinationCategory": "India",
	"travelDate": "2027-06-15",
	"numberOfPeople": "2",
	"hotelCategory": "Deluxe",
	"numberOfChildren": "0",
	"message": "I would like a relaxed cultural trip with time near the backwaters."
}
```

### Field meaning and rules

| Field | Required | Meaning | Rule |
| --- | --- | --- | --- |
| `name` | Yes | Traveller's name | 2 to 100 characters |
| `email` | Yes | Email for replying | Must look like a valid email address |
| `phone` | Yes | Phone with country code | Must contain one supported country code and 10 digits |
| `destination` | Yes | Selected place | Must be one of the listed destinations |
| `destinationCategory` | Yes | Region group | Must be `India` or `International` and match the destination |
| `travelDate` | Yes | Preferred travel date | Must be a real date and cannot be in the past |
| `numberOfPeople` | Yes | Number of travellers | Must be a whole number of at least 1 |
| `hotelCategory` | Yes | Preferred hotel level | Must be `Standard`, `Deluxe`, or `Luxury` |
| `numberOfChildren` | No | Number of children travelling | Whole number of 0 or more; defaults to 0 |
| `message` | No | Extra travel requirements | Up to 2,000 characters |

Supported phone country codes are `+91`, `+1`, `+44`, `+61`, and `+971`. The form sends the country code and the ten-digit number together, for example `+919876543210`.

### Successful response

Status: `201 Created`

```json
{
	"success": true,
	"message": "Enquiry submitted successfully.",
	"enquiryId": "saved-mongodb-id"
}
```

### Error responses

Status: `400 Bad Request` is returned when the JSON is not correct, a required value is missing, the email or phone is invalid, the destination is not available, the category does not match, or the travel date is invalid or in the past.

Example:

```json
{
	"success": false,
	"message": "Please fill in all required fields."
}
```

Status: `500 Internal Server Error` is returned when an unexpected problem occurs, such as a database connection problem.

## Validation And Data Safety

The form checks the details in the browser so the visitor gets quick feedback. The server checks the same details again before saving them. The enquiry model also applies storage rules in MongoDB.

The application does not place database credentials in the browser. The MongoDB connection is used by the server API only. Keep `.env.local` and any other credential file private at all times.

## MongoDB Atlas Setup In Simple Steps

1. Create or sign in to a MongoDB Atlas account.
2. Create a free cluster if you do not already have one.
3. Create a database user with a username and password.
4. Add your current IP address in the Atlas network access settings. For a deployed website, configure access according to your Atlas and security requirements.
5. Choose **Connect**, select the application connection method, and copy the MongoDB connection string.
6. Put that string in `.env.local` as the value of `MONGODB_URI`.
7. Start the website and submit a test enquiry.

The application creates and uses an enquiry collection through the Mongoose model. The saved record includes the traveller details, destination, date, message, and created/updated time.

## Assignment Assumptions And Skipped Features

- Destination names, descriptions, images, and starting prices are static demonstration data. They are not live package inventory or final commercial prices.
- The enquiry form collects a request for planning. It does not make a confirmed booking or process a payment.
- There are no user accounts, login screens, or traveller dashboard because they were outside the Phase 1 requirement.
- There is no admin dashboard or `GET /api/enquiry` endpoint. The required Phase 1 feature is the public `POST /api/enquiry` endpoint.
- The application saves enquiries in MongoDB, but it does not currently send an email notification to the travel team. The success message confirms that the enquiry was received by the application.
- The destination images are bundled in `public/images/destinations` for the demonstration. Before commercial use, replace them with images whose licence and attribution requirements are confirmed.

These choices keep the project focused on the required Home, About, Destinations, Contact, API, database, and deployment flow.

## Deploying To Vercel

### Option 1: Deploy from GitHub

1. Push the project to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com/).
3. Select **Add New Project**.
4. Import the `TravelUnbounded` GitHub repository.
5. Keep the detected Next.js settings as they are.
6. Open the **Environment Variables** section.
7. Add `MONGODB_URI` and paste the MongoDB Atlas connection string as its value.
8. Select **Deploy**.
9. Wait for the build to finish and open the Vercel URL.

### Option 2: Deploy using the Vercel command line

Install the Vercel command line tool, sign in, and run the deployment from the project folder:

```bash
npm install -g vercel
vercel login
vercel
```

When Vercel asks questions, accept the Next.js project settings. Add the database value in Vercel project settings under **Settings > Environment Variables**, then deploy again if required.

For a production deployment, use:

```bash
vercel --prod
```

The deployed application must have `MONGODB_URI` configured in Vercel. A local `.env.local` file is not automatically uploaded to Vercel, and it should not be uploaded because it may contain a secret.

## Common Problems

**The website does not start:** Check that Node.js is installed, run `npm install`, and make sure the terminal is inside the project folder.

**The enquiry is not saving:** Check the `MONGODB_URI` value, the Atlas database user, and the Atlas network access settings. Restart the development server after changing `.env.local`.

**The build fails on Vercel:** Check the Vercel build logs, run `npm run build` locally, and confirm that `MONGODB_URI` was added to the correct Vercel environment.

**The form rejects a phone number:** Enter exactly ten digits after one of the supported country codes.

## Author

**Jaya Kishore Siripurapu**

- Email: [kishore.siripura1484@gmail.com](mailto:kishore.siripura1484@gmail.com)
- GitHub portfolio: [My Portfolio](https://github.com/Kishore-83096/My-Portfolio-/blob/main/myportfolio.md)

## Final Note

Travel Unbounded is built with the idea that planning a trip should feel clear, personal, and enjoyable. The current project provides the foundation for adding more destinations, richer trip details, user accounts, payment features, or a travel team dashboard in future versions.