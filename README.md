# 🚀 Linktree Clone using Next.js

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-green)
![Tailwind](https://img.shields.io/badge/TailwindCSS-4-blue)

A full-stack **Linktree Clone** built with **Next.js, MongoDB, and Tailwind CSS** that allows users to create and share personalized link-in-bio pages.


## ✨ Features

- 🔗 Create and manage multiple links  
- 👤 Dynamic user profile pages (`/[handle]`)  
- ⚡ Fast and responsive UI  
- 🧠 Full-stack functionality using Next.js API routes  
- 🗄️ MongoDB database integration  
- 🔔 Toast notifications (React Toastify)  
- 🌐 Shareable public profile links  

---

## 🛠️ Tech Stack

**Frontend**
- Next.js 16
- React 19
- Tailwind CSS

**Backend**
- Next.js API Routes

**Database**
- MongoDB

---

## 📂 Project Structure

```

linktree_clone_using_nextjs/
│── app/
│   ├── [handle]/page.js
│   ├── api/add/route.js
│   ├── generate/page.js
│   ├── layout.js
│   ├── page.js
│   ├── globals.css
│   ├── favicon.ico
│
│── components/
│   └── Navbar.jsx
│
│── lib/
│   └── mongodb.js
│
│── public/
│   ├── generate.png
│   └── home.png
│
│── .env.local
│── package.json

```

---

## ⚙️ Environment Variables

Create a `.env.local` file and add:

```

MONGODB_URI=mongodb://localhost:27017
NEXT_PUBLIC_HOST=[http://localhost:3000](http://localhost:3000)

```

---

## 🚀 Getting Started

### 1. Clone the Repository

```

git clone [git@github.com:RAHUL6381/linktree_clone_in_next.js.git]
cd linktree_clone_in_next.js

```

### 2. Install Dependencies

```

npm install

```

### 3. Run the Development Server

```

npm run dev

```

Open 👉 http://localhost:3000

---

## 🧠 How It Works

- User enters links in the **generate page**
- Data is sent to backend via `/api/add`
- MongoDB stores the data
- Dynamic route `/[handle]` displays user links

---

## 📸 Screenshots

### 🏠 Home Page
![Home](./public/reference%20images/home_page.png)

### 🔗 Generate Page
![Generate](./public//reference%20images/generate_page.png)

### 👤 User Profile Page
![Profile](./public//reference%20images/profile_page.png)

---

## 📈 Future Improvements

- 🔐 Authentication (Login / Signup)
- 🎨 Theme customization
- 📊 Link analytics (click tracking)
- 🌍 Deployment (Vercel + MongoDB Atlas)
- 📱 Better mobile UI

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository  
2. Create a new branch  
3. Make your changes  
4. Submit a pull request  

---

## 👨‍💻 Author

**Rahul Das**  
🎓 B.E CSE (Cyber Security)  
💻 Aspiring Full Stack Developer   

---

## 📄 License

This project is created for **learning purposes**.

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!

---
---