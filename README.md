# 🔗 Connectify (Full-Stack Social Media App)

A full-stack social media platform where users can register, login, upload profile pictures, create posts with text and media (images/documents), view their profiles and others’, and interact through a clean UI with dark/light mode support.

---


## 🛠 Tech Stack

| Layer         | Technology                          |
|---------------|-------------------------------------|
| Frontend      | React.js, Axios, React Router DOM   |
| Backend       | Node.js, Express.js, Multer         |
| Database      | MongoDB (with Mongoose ODM)         |
| Authentication| Session-based Auth (`express-session`) |
| Styling       | CSS, Dark/Light Mode Toggle         |
| File Uploads  | `multer` for profile and post files |

---

## 📁 Folder Structure
Connectify/
│
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── Profile.js
│   │   ├── components/
│   │   │   └── Navbar.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── api.js
│   │   ├── App.js
│   │   └── index.js
│
└── server/
    ├── config/
    │   └── db.js
    ├── middleware/
    │   └── upload.js
    ├── models/
    │   ├── User.js
    │   └── Post.js
    ├── routes/
    │   ├── auth.js
    │   ├── posts.js
    │   └── users.js
    ├── uploads/
    └── server.js



🔧 Installation
1. Clone the Repository
bash
Copy
Edit
git clone https://github.com/yourusername/linkedin-clone.git
cd linkedin-clone


2. Start Server
bash
Copy
Edit
cd server
npm install
npm start


3. Start Client
bash
Copy
Edit
cd client
npm install
npm start


 API Routes
✅ Auth
POST /api/auth/register → Register new user (with optional profile pic)

POST /api/auth/login → Login user

GET /api/auth/logout → Destroy session

✅ Posts
POST /api/posts → Create post (text + file)

GET /api/posts → Get all posts

✅ Users
GET /api/users/:id → Get profile info and posts by user ID

📦 Packages Used
Client
axios

react-router-dom

react-context-api

Server
express, mongoose

express-session

multer

cors, dotenv, bcrypt

