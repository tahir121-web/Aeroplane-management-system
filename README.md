# ✈️ Airport Management System

A modern, full-featured Airport Management System built with React, featuring beautiful UI, smooth animations, and comprehensive flight and booking management capabilities.

![React](https://img.shields.io/badge/React-18.2.0-blue)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.2-purple)
![Vite](https://img.shields.io/badge/Vite-5.0.8-green)

## 🌟 Features

### Core Functionality
- **User Authentication**: Secure login and registration system
- **User Management**: Complete CRUD operations for user accounts
- **Flight Management**: Add, edit, delete, and manage flights with real-time status
- **Booking System**: Book and cancel tickets for users
- **Dashboard**: Comprehensive overview with statistics and quick actions

### Enhanced Features
- ✨ **Modern UI/UX**: Beautiful gradient designs and smooth animations
- 📱 **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile
- 🔍 **Search & Filter**: Quick search and filter capabilities
- 🔔 **Toast Notifications**: Real-time feedback for all actions
- 🎨 **Custom Styling**: Modern CSS with animations and transitions
- 📊 **Statistics Dashboard**: Real-time stats and flight status overview
- 🎯 **Status Management**: Track flight status (On Time, Delayed, Boarding, Cancelled)
- 💾 **Local Storage**: Persistent data storage using browser localStorage

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or download the project**
   ```bash
   cd "Aeroplane management system"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - The app will automatically open at `http://localhost:3000`
   - If not, manually navigate to the URL shown in the terminal

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

## 📁 Project Structure

```
aeroplane-management-system/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Modal.jsx
│   │   ├── Card.jsx
│   │   ├── Navbar.jsx
│   │   └── LoadingSpinner.jsx
│   ├── context/             # React Context providers
│   │   ├── AuthContext.jsx
│   │   ├── UserContext.jsx
│   │   └── TicketContext.jsx
│   ├── pages/               # Page components
│   │   ├── Splash.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Users.jsx
│   │   ├── Tickets.jsx
│   │   └── Bookings.jsx
│   ├── routes/              # Routing configuration
│   │   └── AppRoutes.jsx
│   ├── styles/              # CSS styles
│   │   └── index.css
│   ├── App.jsx              # Main app component
│   └── main.jsx             # Entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🎯 Usage Guide

### 1. **Getting Started**
   - The app starts with a beautiful splash screen
   - You'll be redirected to the login page

### 2. **Registration/Login**
   - Register a new account or login with existing credentials
   - All user data is stored in browser localStorage

### 3. **Dashboard**
   - View statistics: Total Users, Flights, Bookings, Active Flights
   - See recent flights and their status
   - Quick access to all major sections

### 4. **User Management**
   - Add new users with username and password
   - Edit existing user information
   - Delete users (with confirmation)
   - Search users by username

### 5. **Flight Management**
   - Add flights with:
     - Flight name (e.g., AA123)
     - Departure time
     - Gate number
     - Status (On Time, Delayed, Boarding, Cancelled)
   - Edit or delete flights
   - Filter by status
   - Search flights by name or gate

### 6. **Booking Management**
   - View all available flights
   - Book tickets for users from dropdown
   - View user bookings
   - Cancel bookings
   - Filter bookings by user

## 🎨 Design Features

### Color Scheme
- **Primary**: Blue gradient (#667eea to #764ba2)
- **Success**: Green (#198754)
- **Danger**: Red (#dc3545)
- **Warning**: Yellow (#ffc107)
- **Info**: Cyan (#0dcaf0)

### Animations
- Smooth page transitions
- Hover effects on cards and buttons
- Floating plane icon on splash screen
- Slide-in animations for modals
- Loading spinners

### Responsive Design
- Mobile-first approach
- Breakpoints at 768px and 992px
- Adaptive layouts for all screen sizes

## 🔧 Technologies Used

- **React 18.2.0**: UI library
- **React Router DOM 6.20.0**: Routing
- **Bootstrap 5.3.2**: CSS framework
- **React Icons 4.12.0**: Icon library
- **React Toastify 9.1.3**: Toast notifications
- **Vite 5.0.8**: Build tool and dev server

## 📝 Context API Usage

The app uses React Context API for state management:

### AuthContext
- Manages user authentication
- Handles login, logout, and registration
- Persists user session in localStorage

### UserContext
- Manages user data
- Provides CRUD operations for users
- Includes search functionality

### TicketContext
- Manages flight/ticket data
- Handles bookings and cancellations
- Provides search and filter capabilities

## 🎯 Key Features Explained

### Protected Routes
- All pages except Login, Register, and Splash are protected
- Users must be authenticated to access dashboard and management pages

### Local Storage
- All data persists in browser localStorage
- Data survives page refreshes
- No backend required for demo purposes

### Form Validation
- Client-side validation for all forms
- Real-time error messages
- Prevents invalid data submission

### Toast Notifications
- Success messages for successful operations
- Error messages for failed operations
- Info messages for informational updates

## 🚀 Future Enhancements

Potential features to add:
- Backend API integration
- Database storage
- User roles and permissions
- Email notifications
- Flight scheduling calendar
- Payment integration
- Advanced reporting
- Multi-language support

## 📸 Screenshots

*Note: Add screenshots of your application here*

## 🤝 Contributing

This is a demo project, but suggestions and improvements are welcome!

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Author

Built with ❤️ for efficient airport management

---

**Enjoy managing your airport! ✈️**

