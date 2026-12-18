# Full Stack Blog Application

A blogging application built with Next.js and MongoDB. The project brings together a public blog website and an admin dashboard in a single application. Readers can browse posts by category, open individual articles and subscribe with their email address. The dashboard provides a simple way to publish posts, remove them and manage subscribers.

## Features

### Blog website
- Browse posts stored in MongoDB.
- Filter articles by Technology, Startup or Lifestyle.
- Read individual articles with their title, author, thumbnail and content.
- Subscribe by entering an email address.

### Admin dashboard
- Add blog posts with a title, description, category and thumbnail.
- View published posts and delete those that are no longer needed.
- View and remove email subscriptions.
- Receive notifications when supported operations are completed.

## Tech Stack

| Technology | Usage |
| --- | --- |
| Next.js 14 and React 18 | Pages, components and backend route handlers |
| JavaScript | Application logic |
| Tailwind CSS | Styling and layout |
| MongoDB and Mongoose | Database storage and models |
| Axios | HTTP requests |
| React Toastify | Feedback notifications |

## Project Structure

```text
next-blog-app/
├── app/
│   ├── admin/           # Blog and subscriber management
│   ├── api/
│   │   ├── blog/        # Blog endpoints
│   │   └── email/       # Subscription endpoints
│   ├── blogs/[id]/      # Individual article page
│   └── page.js          # Homepage
├── Assets/              # Images and shared UI assets
├── Components/          # Reusable React components
├── lib/
│   ├── config/          # MongoDB connection
│   └── models/          # Blog and email schemas
├── public/              # Uploaded thumbnails
├── .env.example
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- A MongoDB database (local or MongoDB Atlas)

Download or clone the repository, open the project folder in a terminal and install the dependencies:

```bash
npm ci
```

Create a `.env.local` file in the root folder using `.env.example` as a reference:

```env
MONGODB_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB connection string. If you use MongoDB Atlas, make sure your database user and network access are configured.

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

A new database will be empty. Use the admin dashboard to publish a few posts and then return to the homepage to view them.

## Application Routes

| Route | Purpose |
| --- | --- |
| `/` | Browse and filter blog posts |
| `/blogs/[id]` | Read an individual article |
| `/admin` | Admin dashboard |
| `/admin/addProduct` | Publish a blog post |
| `/admin/blogList` | View and delete posts |
| `/admin/subscriptions` | Manage email subscriptions |

## API Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/blog` | Retrieve all blog posts |
| GET | `/api/blog?id=<id>` | Retrieve a single post |
| POST | `/api/blog` | Create a blog post with a thumbnail |
| DELETE | `/api/blog?id=<id>` | Delete a post |
| GET | `/api/email` | Retrieve subscribers |
| POST | `/api/email` | Save an email subscription |
| DELETE | `/api/email?id=<id>` | Remove a subscriber |

## How It Works

The frontend sends requests to Next.js route handlers using Axios. These handlers use Mongoose models to read and write data in MongoDB. When a post is published, its thumbnail is saved in the local `public` directory and its image path is stored alongside the post in the database. The homepage retrieves the saved posts and displays them as cards, while a dynamic route opens the complete article.

Email subscriptions are stored in a separate collection and can be viewed or removed through the dashboard.

## Current Limitations and Future Improvements

This is a learning project intended for local development. The admin dashboard and management APIs do not currently have authentication or authorization. Before deploying it publicly, the project needs protected admin routes and APIs, stronger input and file-upload validation, and safe rendering of article content.

Other possible improvements include editing existing posts, adding search and pagination, storing thumbnails in cloud storage, and sending newsletters to subscribers. At present, the subscription feature saves email addresses but does not send newsletters.
