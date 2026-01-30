# 📚 BookShelf - Full-Stack E-Commerce Bookstore Application

<div align="center">

![BookShelf Logo](https://img.shields.io/badge/BookShelf-Bookstore-blue?style=for-the-badge)
![MERN Stack](https://img.shields.io/badge/Stack-MERN-green?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

A modern, full-stack e-commerce bookstore application built with the MERN stack, featuring secure payment processing, user authentication, and comprehensive book management.

[Live Demo](#) • [Documentation](#documentation) • [Features](#features) • [Tech Stack](#tech-stack)

</div>

---

## 📸 Screenshots

### Home Page
![Home Page](./screenshots/home.png)
*Beautiful landing page with featured books and categories*

### Shop Page
![Shop Page](./screenshots/shop.png)
*Browse books with search and filtering options*

### Purchase Page
![Purchase Page](./screenshots/purchase.png)
*Secure checkout with Stripe payment integration*

---

## ✨ Features

### 🔐 Authentication & Authorization
- User registration and login with JWT authentication
- Secure password hashing with bcrypt
- Protected routes and session management
- Cookie-based authentication
- User logout functionality

### 📖 Book Management
- Browse all books
- Search books by title
- Category-based filtering
- Price range filtering
- Book details page with images and descriptions
- Admin can upload, update, and delete books
- Image upload with Cloudinary integration

### 🛒 E-Commerce Features
- Shopping cart functionality
- Quantity selection for purchases (1 or more)
- Stripe payment gateway integration
- Order history with grouped purchases (shows quantity)
- Purchase tracking and management
- Secure payment processing

### 🎨 UI/UX Features
- Responsive design (mobile-first approach)
- Modern UI with Tailwind CSS
- Smooth animations with Framer Motion
- Toast notifications for user feedback
- Loading states and error handling
- Beautiful gradient designs

---

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **Stripe React** - Payment components
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Hot Toast** - Notifications
- **Vite** - Build tool

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Stripe** - Payment processing
- **Cloudinary** - Image storage
- **bcryptjs** - Password hashing
- **Zod** - Schema validation

### DevOps & Tools
- **Git** - Version control
- **npm** - Package manager
- **Nodemon** - Development server
- **ESLint** - Code linting

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB** (local or Atlas account)
- **Stripe** account (for payments)
- **Cloudinary** account (for image storage)

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/bookstore-app.git
cd bookstore-app
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file in the `Backend` directory:

```env
PORT=4001
MongoDBURI=your_mongodb_connection_string
cloud_name=your_cloudinary_cloud_name
api_key=your_cloudinary_api_key
api_secret=your_cloudinary_api_secret
JWT_SECRET=your_jwt_secret_key
JWT_ADMIN_PASSWORD=your_admin_password
STRIPE_SECRET_KEY=your_stripe_secret_key
NODE_ENV=development
```

### 3. Frontend Setup

```bash
cd ../Frontend
npm install
```

### 4. Run the Application

**Start Backend Server:**
```bash
cd Backend
npm start
```

**Start Frontend Development Server:**
```bash
cd Frontend
npm run dev
```

The application will be available at:
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:4001`

---

## 📁 Project Structure

```
bookStoreApp/
├── Backend/
│   ├── controller/          # Business logic
│   │   ├── book.controller.js
│   │   ├── order.controller.js
│   │   └── user.controller.js
│   ├── model/               # Database models
│   │   ├── book.model.js
│   │   ├── order.model.js
│   │   ├── purchase.model.js
│   │   └── user.model.js
│   ├── route/               # API routes
│   │   ├── book.route.js
│   │   ├── order.route.js
│   │   └── user.route.js
│   ├── middlewares/         # Custom middlewares
│   │   └── user.mid.js
│   ├── config.js            # Configuration
│   ├── index.js             # Entry point
│   └── package.json
│
├── Frontend/
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── About.jsx
│   │   │   ├── Banner.jsx
│   │   │   ├── Buy.jsx
│   │   │   ├── Cards.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Logout.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Purchases.jsx
│   │   │   ├── Shop.jsx
│   │   │   ├── Signup.jsx
│   │   │   └── TopSellers.jsx
│   │   ├── context/        # Context providers
│   │   │   └── AuthProvider.jsx
│   │   ├── home/           # Home page
│   │   │   └── Home.jsx
│   │   ├── Shopping/       # Shopping pages
│   │   │   └── Shopping.jsx
│   │   ├── App.jsx         # Main app component
│   │   ├── main.jsx        # Entry point
│   │   └── index.css       # Global styles
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## 🔌 API Endpoints

### Books
- `GET /book` - Get all books
- `GET /book/:bookId` - Get book details
- `POST /book/upload` - Upload new book (admin, requires auth)
- `PUT /book/update/:bookId` - Update book (admin, requires auth)
- `DELETE /book/delete/:bookId` - Delete book (admin, requires auth)
- `POST /book/buy/:bookId` - Create payment intent (requires auth)

### Users
- `POST /user/signup` - User registration
- `POST /user/login` - User login
- `GET /user/logout` - User logout
- `GET /user/purchases` - Get user purchases (requires auth)

### Orders
- `POST /order` - Create order (requires auth)

---

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Input validation with Zod
- CORS configuration
- Secure cookie handling
- Environment variables for sensitive data
- Protected API routes

---

## 📦 Building for Production

### Backend
```bash
cd Backend
npm install --production
```

### Frontend
```bash
cd Frontend
npm run build
```

The production build will be in the `Frontend/dist` directory.

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Raghu Poojary**

- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)
- Email: your.email@example.com

---

## 🙏 Acknowledgments

- [Stripe](https://stripe.com/) for payment processing
- [Cloudinary](https://cloudinary.com/) for image storage
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [React](https://react.dev/) community

---

## 📊 Project Status

✅ **Active Development** - This project is actively maintained and updated.

### Completed Features
- ✅ User authentication (signup, login, logout)
- ✅ Book CRUD operations (admin)
- ✅ Payment integration with Stripe
- ✅ Shopping cart with quantity selection
- ✅ Order management
- ✅ Purchase history with quantity grouping
- ✅ Search and filter functionality
- ✅ Responsive design

### Future Enhancements
- [ ] Book reviews and ratings
- [ ] Wishlist functionality
- [ ] User profile management
- [ ] Admin dashboard with analytics
- [ ] Book recommendations
- [ ] Pagination for book listings
- [ ] Email notifications
- [ ] Advanced search features

---

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Contact the author via email

---

<div align="center">

**⭐ Star this repo if you find it helpful! ⭐**

Made with ❤️ using MERN Stack

</div>
