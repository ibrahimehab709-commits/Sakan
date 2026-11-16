# Sakan

**Course:** Electronic Business Development (BINF 503) · Winter 2026
**Instructor:** Dr. Nourhan Hamdi
**Teaching Assistants:** Mr. Nour Gaser, Mr. Omar Alaa, Ms. Mariam Khalid, Mr. Younes Zied, Mr. Mahmoud Hani

## 1. Team

| Name | Student ID | Tutorial group | GitHub username |
|---|---|---|---|
| Ibrahim Ehab | 13006317 | T6 | ibrahimehab709-commits |
| mohamed farouk  | 13004548 | T6 | farouk-ux |
| Moataz gamal  | 13006293 | T8 | moatazgamaleldahan-creator |
| yehia tarek  | 13006870 | T8 | yehiatarek12-web |
| mariam mahmoud | 14005095 | t1 | mariamlatiiiiif |
| judy mohamed | 16005989 | t1 | judymohamed11 |

## 2. The idea

Sakan is a web application that helps university students find housing near their campus. Apartment owners post listings with the price, area, number of rooms and a description, and students browse them, save the ones they like, and request a viewing directly from the owner. Today students depend on scattered Facebook groups and brokers, with unclear prices and no easy way to reach owners; Sakan puts every listing in one place and lets students and owners deal with each other directly.

## 3. Features

### 3.1 The full product

- Students and apartment owners register and log in with their own role
- Owners create, edit and delete apartment listings
- Owners mark a listing as rented so it no longer appears as available
- Students browse all available listings and open a listing's details page
- Students search and filter listings by area, price range and number of rooms
- Students save listings to their favourites and remove them
- Students request a viewing of an apartment with a preferred date and a message
- Owners accept or reject viewing requests, and students see the status of their requests
- Students post roommate requests to find someone to share an apartment with
- Owners upload photos for each listing
- Students rate and review an apartment after renting it
- In-app chat between students and owners
- Map view showing listings near the campus
- Admin dashboard to verify owners and remove fake or inappropriate listings
- Online payment of the first month's rent or a deposit

### 3.2 The use cases we will build

| # | Use case | What the user does | What they see | What is stored |
|---|---|---|---|---|
| 1 | Registration and login | Registers with name, email, password and role (student or owner); logs in with email and password | Their home page, with their name in the header | A User, with the password hashed |
| 2 | Create a listing | An owner fills in a form with the title, area, address, monthly price, number of rooms and description, and submits it | The new listing on their "My listings" page and in the list of available listings | A Listing linked to the owner |
| 3 | Edit or delete a listing | An owner opens one of their listings, changes its details or marks it as rented, or deletes it | The updated listing, or the listing removed from "My listings" | The Listing is updated, or deleted |
| 4 | Request a viewing | A student opens a listing's details page and sends a viewing request with a preferred date and a message | The request on their "My requests" page with the status "pending" | A ViewingRequest linked to the student and the listing, with status "pending" |
| 5 | Accept or reject a viewing | An owner opens their incoming requests and accepts or rejects each one | The request's new status on the owner's page; the student sees it on "My requests" | The ViewingRequest's status is updated to "accepted" or "rejected" |
| 6 | Save to favourites | A student clicks "Save" on a listing, or "Remove" on their favourites page | The listing on their "My favourites" page, or removed from it | The listing's id is added to or removed from the User's favourites |

## 4. Who owns what

| Member | Use case |
|---|---|
| Ibrahim Ehab | 1. Registration and login |
| moataz gamal | 2. Create a listing |
| yehia tarek | 3. Edit or delete a listing |
| judy abbas | 4. Request a viewing |
| mariam mahmoud | 5. Accept or reject a viewing |
| mohamed farouk | 6. Save to favourites |

## 5. Data model

### User

```js
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // stored hashed, never as plain text
  role: { type: String, enum: ["student", "owner"], default: "student" },
  phone: { type: String },
  favourites: [{ type: mongoose.Schema.Types.ObjectId, ref: "Listing" }],
});
```

### Listing

```js
const listingSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    area: { type: String, required: true },
    address: { type: String, required: true },
    price: { type: Number, required: true }, // monthly rent in EGP
    rooms: { type: Number, required: true },
    description: { type: String },
    isRented: { type: Boolean, default: false },
  },
  { timestamps: true }
);
```

### ViewingRequest

```js
const viewingRequestSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    listing: { type: mongoose.Schema.Types.ObjectId, ref: "Listing", required: true },
    preferredDate: { type: Date, required: true },
    message: { type: String },
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);
```

## 6. Run it locally

> Leave this section as it is until Submission 2 (Thursday 10 December 2026,
> 23:59). Then fill it in: we follow these steps to run your project.

### Back end

```bash
cd backend
npm install
# create backend/.env from backend/.env.example (see the table below)
npm start
```

The API runs on http://localhost:3000.

| Variable in `.env` | What it is |
|---|---|
| `MONGODB_URI` | The connection string of your MongoDB Atlas database |
| `JWT_SECRET` | Any long random text, used to sign login tokens |
| [Any other variable] | [What it is] |

### Front end

```bash
cd frontend
npm install
npm run dev
```

The app runs on [the address `npm run dev` prints, e.g. http://localhost:5173].
