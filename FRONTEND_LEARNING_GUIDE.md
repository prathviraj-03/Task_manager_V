# 📚 Complete Frontend Learning Guide - TaskPro Todo Application

> **Note:** This guide assumes ZERO React knowledge. We'll build up from basics to advanced concepts with real-world examples.

---

## 📋 Table of Contents

1. [Basic Concepts](#basic-concepts)
2. [Project File Structure](#project-file-structure)
3. [React Component Lifecycle](#react-component-lifecycle)
4. [Complete Frontend Workflow](#complete-frontend-workflow)
5. [Detailed File Explanations](#detailed-file-explanations)
6. [JWT Authentication Workflow](#jwt-authentication-workflow)
7. [How It All Works Together](#how-it-all-works-together)

---

## 🎯 Basic Concepts

### What is React?
Think of React like a **smart LEGO builder**. Instead of manually building everything from scratch:
- You create reusable pieces (Components)
- React automatically updates the display when things change (State)
- React is very fast at updating only what changed (Virtual DOM)

### What is Frontend?
Frontend = **Everything the user sees and interacts with** (buttons, forms, text, colors, etc.)

### Key Terms You'll See:
| Term | Real-World Example |
|---------|-------------------|
| **Component** | A reusable card that shows one task |
| **State** | The current data (e.g., is modal open? true/false) |
| **Props** | Instructions passed to a component (like arguments) |
| **Hook** | A React function that "hooks into" React features (useState, useEffect) |
| **Context** | A way to share data globally without passing it everywhere |
| **API** | A way to talk to the backend server |
| **JWT Token** | A secure ID card that proves you're logged in |

---

## 📁 Project File Structure

```
CLIENT_VIEW/                          ← Main frontend folder
├── src/                              ← All source code lives here
│   ├── main.jsx                      ← Entry point: starts the app
│   ├── app/
│   │   ├── App.jsx                   ← Root component (wraps everything)
│   │   ├── AppLayout.jsx             ← Layout wrapper (sidebar + main content)
│   │   ├── routes.jsx                ← Defines all URL routes
│   │   └── providers.jsx             ← Sets up global features (Auth, Toast, Router)
│   │
│   ├── api/                          ← HTTP requests to backend
│   │   ├── axios.js                  ← Axios config with JWT interceptor
│   │   ├── auth.js                   ← Login/Register requests
│   │   ├── task.js                   ← Create/Read/Update/Delete tasks
│   │   ├── stats.js                  ← Get statistics
│   │   └── admin.js                  ← Admin endpoints
│   │
│   ├── modules/                      ← Feature folders (Auth, Tasks, Stats, Admin)
│   │   ├── auth/
│   │   │   ├── context/
│   │   │   │   └── AuthContext.jsx   ← Manages user login state globally
│   │   │   ├── hooks/
│   │   │   │   └── useAuth.js        ← Hook to access auth data anywhere
│   │   │   ├── pages/
│   │   │   │   ├── Login.jsx         ← Login form page
│   │   │   │   └── Register.jsx      ← Register form page
│   │   │
│   │   ├── task/
│   │   │   ├── components/
│   │   │   │   ├── TaskCard.jsx      ← Single task card UI
│   │   │   │   ├── TaskForm.jsx      ← Form to create/edit tasks
│   │   │   │   ├── TaskList.jsx      ← Shows all tasks in a grid
│   │   │   │   └── TaskFilters.jsx   ← Filter and search tasks
│   │   │   ├── hooks/
│   │   │   │   └── useTasks.js       ← Hook managing task data (fetch, create, update, delete)
│   │   │   ├── pages/
│   │   │   │   ├── Dashboard.jsx     ← Main dashboard page
│   │   │   │   └── TasksPage.jsx     ← All tasks page
│   │   │   ├── utils/
│   │   │   │   └── taskHelpers.js    ← Helper functions for tasks
│   │   │
│   │   ├── stats/
│   │   │   ├── components/
│   │   │   │   └── StatsCard.jsx     ← Displays one stat (e.g., "5 tasks done")
│   │   │   └── pages/
│   │   │       └── StatsPage.jsx     ← Page with charts and statistics
│   │   │
│   │   └── admin/
│   │       └── pages/
│   │           └── AdminDashboard.jsx ← Admin panel (manage users, all tasks)
│   │
│   ├── components/                   ← Reusable components used everywhere
│   │   ├── common/
│   │   │   ├── Button.jsx            ← Reusable button component
│   │   │   ├── Input.jsx             ← Reusable input field
│   │   │   ├── Modal.jsx             ← Popup dialog box
│   │   │   ├── ConfirmModal.jsx      ← Confirm delete dialog
│   │   │   └── Loader.jsx            ← Loading spinner
│   │   │
│   │   └── layout/
│   │       ├── Navbar.jsx            ← Top navigation bar
│   │       ├── Sidebar.jsx           ← Left sidebar with menu
│   │       └── ProtectedRoute.jsx    ← Checks if user is logged in before showing page
│   │
│   ├── hooks/                        ← Custom React hooks
│   │   └── useDebounce.js            ← Delays search input to reduce API calls
│   │
│   ├── utils/                        ← Helper functions
│   │   ├── constants.js              ← Constants (status, priority options)
│   │   ├── helpers.js                ← Utility functions (format date, check overdue)
│   │   └── pagination.js             ← Handle page numbers
│   │
│   ├── styles/
│   │   └── global.css                ← Global styling (colors, fonts, etc)
│   │
│   └── assets/                       ← Images, icons, fonts

├── index.html                        ← HTML file (just has <div id="root">)
├── vite.config.js                    ← Build tool configuration
├── package.json                      ← Dependencies list
└── eslint.config.js                  ← Code quality rules
```

### One-Line File Descriptions:

| File | What It Does |
|---------|----------|
| `main.jsx` | Boots up the entire app by rendering App into the HTML |
| `App.jsx` | Root component that wraps all features |
| `routes.jsx` | Maps URLs to pages (e.g., /login → Login page) |
| `providers.jsx` | Sets up global services (Auth, Toast notifications, Router) |
| `AuthContext.jsx` | Global auth state (who is logged in, login function, logout function) |
| `useAuth.js` | Hook to access auth state from any component |
| `useTasks.js` | Hook managing task data (fetch, create, update, delete) |
| `axios.js` | HTTP client with automatic JWT token attachment |
| `auth.js` | API calls for login/register |
| `task.js` | API calls for task CRUD operations |
| `ProtectedRoute.jsx` | Component that blocks unauthenticated users |
| `TaskForm.jsx` | Form to create/edit tasks |
| `TaskCard.jsx` | Visual card showing one task |
| `Modal.jsx` | Popup overlay (used for forms, confirmations) |
| `Button.jsx` | Reusable button with loading state |
| `Input.jsx` | Reusable input field |

---

## ⚛️ React Component Lifecycle

### What is a Component?
A **Component** is a reusable piece of UI. Think of it like a function that returns HTML.

```jsx
// Simple component (functional)
function HelloComponent() {
  return <h1>Hello World!</h1>;
}

// This renders as: <h1>Hello World!</h1>
```

### Component Lifecycle (Birth → Death)

Every component has 3 main phases:

#### **1️⃣ MOUNT (Birth)**
When component appears on screen for the first time.

```
User navigates to /login
          ↓
React loads Login component
          ↓
Component initializes State
          ↓
Component renders to HTML
          ↓
useEffect with [] runs (ONE TIME only)
          ↓
Component visible on screen ✅
```

**Real Example: Login Page Mounting**
```jsx
import { useEffect, useState } from 'react';

function Login() {
  const [email, setEmail] = useState('');
  
  // Runs ONCE when component mounts (appears)
  useEffect(() => {
    console.log('Login page loaded!');
    // Could fetch stored email here
  }, []);  // Empty [] means "run once"
  
  return <form>...</form>;
}
```

#### **2️⃣ UPDATE (Life)**
When component data changes, component re-renders.

```
User types in email input
          ↓
State updates (email = "user@example.com")
          ↓
React detects change
          ↓
Component re-renders
          ↓
HTML updates on screen ✅
```

**Real Example: Form Updating**
```jsx
function Login() {
  const [email, setEmail] = useState('');
  
  // Runs EVERY TIME email changes
  useEffect(() => {
    console.log('Email changed to:', email);
  }, [email]);  // [email] means "run when email changes"
  
  return (
    <input 
      value={email}
      onChange={(e) => setEmail(e.target.value)}  // Updates state
    />
  );
}
```

#### **3️⃣ UNMOUNT (Death)**
When component disappears from screen.

```
User navigates away from /login
          ↓
Login component removed
          ↓
useEffect cleanup function runs (if it exists)
          ↓
Component removed from memory ✅
```

**Real Example: Cleanup**
```jsx
function Dashboard() {
  useEffect(() => {
    // Runs when component mounts
    const interval = setInterval(() => {
      console.log('Fetching tasks...');
    }, 5000);
    
    // Cleanup function (runs when component unmounts)
    return () => {
      clearInterval(interval);  // Stop fetching when leaving page
    };
  }, []);
  
  return <div>Dashboard</div>;
}
```

### State & Re-rendering

**State = The data that changes and triggers re-renders**

```jsx
function Counter() {
  const [count, setCount] = useState(0);  // count is state
  
  // When user clicks button:
  // 1. setCount(count + 1) updates the state
  // 2. React detects change
  // 3. Component re-renders with new count
  // 4. HTML updates on screen
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Click Me
      </button>
    </div>
  );
}
```

### Real-World Example: Complete Lifecycle

```jsx
import { useEffect, useState } from 'react';
import { taskAPI } from '../api/task';

function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // 1️⃣ MOUNT: When page loads
  useEffect(() => {
    fetchTasks();
  }, []);  // [] = runs once on mount
  
  // 2️⃣ UPDATE: When component updates
  useEffect(() => {
    console.log('Tasks changed:', tasks);
  }, [tasks]);  // Runs when tasks changes
  
  // Function to fetch tasks from server
  const fetchTasks = async () => {
    setLoading(true);
    try {
      const { data } = await taskAPI.getAll();
      setTasks(data);
    } finally {
      setLoading(false);
    }
  };
  
  // 3️⃣ UNMOUNT: When leaving page (cleanup)
  useEffect(() => {
    return () => {
      console.log('TasksPage is being unmounted');
      // Could cancel API requests here
    };
  }, []);
  
  if (loading) return <p>Loading...</p>;
  
  return (
    <div>
      {tasks.map((task) => (
        <div key={task.id}>{task.title}</div>
      ))}
    </div>
  );
}
```

---

## 🔄 Complete Frontend Workflow

### The Big Picture

```
┌─────────────────────────────────────────────────────────────┐
│                     USER OPENS BROWSER                      │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ↓
           ┌─────────────────────────────┐
           │   Browser loads index.html  │
           │  (just a blank <div id>)    │
           └────────────┬────────────────┘
                        │
                        ↓
                ┌────────────────────┐
                │  main.jsx runs     │
                │  (app entry point) │
                └────────┬───────────┘
                         │
                         ↓
          ┌──────────────────────────────┐
          │  React renders <App />       │
          │  to the blank <div>          │
          └────────────┬─────────────────┘
                       │
                       ↓
      ┌────────────────────────────────────┐
      │ providers.jsx wraps everything     │
      │  ✓ Auth system                     │
      │  ✓ Router (URL handling)           │
      │  ✓ Toast notifications            │
      └────────────┬───────────────────────┘
                   │
                   ↓
        ┌──────────────────────────┐
        │  AppRoutes shows correct │
        │  page based on URL       │
        │  (e.g., /login)          │
        └────────────┬─────────────┘
                     │
                     ↓
          ┌────────────────────────┐
          │ User sees Login page    │
          │ ✓ Email input          │
          │ ✓ Password input       │
          │ ✓ Submit button        │
          └────────────┬───────────┘
                       │
                       ↓
        ┌──────────────────────────────┐
        │ User types email & password  │
        │ (State updates → Re-render)  │
        └────────────┬─────────────────┘
                     │
                     ↓
      ┌─────────────────────────────────┐
      │ User clicks "Sign In" button    │
      │ handleSubmit() function runs    │
      └────────────┬────────────────────┘
                   │
                   ↓
    ┌──────────────────────────────────────┐
    │ axios makes POST to /api/auth/login  │
    │ (with JWT interceptor attached)      │
    └────────────┬───────────────────────┘
                 │
                 ↓
    ┌────────────────────────────────┐
    │ Backend validates credentials  │
    │ Backend sends back JWT token   │
    │ & user data                    │
    └────────────┬───────────────────┘
                 │
                 ↓
  ┌──────────────────────────────────────┐
  │ AuthContext.login() function:        │
  │  1. Saves token to localStorage      │
  │  2. Saves user data to localStorage  │
  │  3. Updates user state               │
  │  4. Triggers re-render               │
  └────────────┬───────────────────────┘
               │
               ↓
   ┌──────────────────────────────────┐
   │ ProtectedRoute sees user logged   │
   │ in, allows navigation to /tasks   │
   └────────────┬────────────────────┘
                │
                ↓
        ┌──────────────────────┐
        │ TasksPage loads      │
        │ useEffect runs       │
        │ useTasks.fetch()     │
        └──────────┬───────────┘
                   │
                   ↓
     ┌────────────────────────────────┐
     │ axios makes GET /api/tasks     │
     │ (JWT auto-added by interceptor)│
     └──────────┬────────────────────┘
                │
                ↓
      ┌──────────────────────────────┐
      │ Backend validates JWT token  │
      │ Backend sends back tasks     │
      └──────────┬───────────────────┘
               │
               ↓
    ┌──────────────────────────────────┐
    │ useTasks updates task state:     │
    │ setTasks(response.data)          │
    └──────────┬───────────────────────┘
               │
               ↓
       ┌──────────────────────────┐
       │ Component re-renders     │
       │ with new task data       │
       │ User sees tasks on page  │
       └──────────────────────────┘
```

### Each Step Explained

#### Step 1: App Boots Up
```jsx
// main.jsx - The very first file that runs
import App from './app/App'
createRoot(document.getElementById('root')).render(<App />)
// This takes the React App and puts it into the HTML
```

#### Step 2: Providers Setup
```jsx
// providers.jsx - Sets up global systems
<BrowserRouter>              {/* Enables URL routing */}
  <AuthProvider>             {/* Shares auth state globally */}
    {children}
    <Toaster />              {/* Shows notifications */}
  </AuthProvider>
</BrowserRouter>
```

#### Step 3: Routes Direct to Pages
```jsx
// routes.jsx - Maps URLs to components
<Routes>
  <Route path="/login" element={<Login />} />
  <Route path="/tasks" element={<ProtectedRoute><TasksPage /></ProtectedRoute>} />
</Routes>

// Example: User visits /login → Login component appears
```

#### Step 4: Component Renders
```jsx
// Login.jsx - What user sees
function Login() {
  return (
    <div>
      <input placeholder="Email" />
      <input placeholder="Password" type="password" />
      <button>Sign In</button>
    </div>
  );
}
```

#### Step 5: User Interacts (Event Handlers)
```jsx
function Login() {
  const [email, setEmail] = useState('');
  
  // User types → input onChange fires → setEmail updates → re-render
  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };
  
  // User clicks button → onClick fires → handleSubmit runs
  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await login({ email, password });
    // Handle response
  };
  
  return (
    <>
      <input onChange={handleEmailChange} value={email} />
      <button onClick={handleSubmit}>Sign In</button>
    </>
  );
}
```

#### Step 6: API Call (Talk to Backend)
```jsx
// axios.js - Axios client with JWT
const api = axios.create({ baseURL: 'http://localhost:5000' });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    // Automatically adds JWT to every request header
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// auth.js - Uses axios to make login request
const login = (data) => {
  return api.post('/api/auth/login', data);
  // This sends email + password to backend
}
```

#### Step 7: Process Response
```jsx
// AuthContext.jsx - Handles login response
const login = async (creds) => {
  const { data: res } = await authAPI.login(creds);
  
  if (res.success) {
    // Save JWT token to browser storage
    localStorage.setItem('token', res.data.token);
    
    // Save user info to browser storage
    localStorage.setItem('user', JSON.stringify(res.data.user));
    
    // Update state (triggers re-render)
    setUser(res.data.user);
    
    // Show success message
    toast.success(`Welcome back, ${res.data.user.name}!`);
  }
  
  return res;
};
```

#### Step 8: Navigation (Go to New Page)
```jsx
// Login.jsx
const navigate = useNavigate();

const handleSubmit = async () => {
  const res = await login(credentials);
  
  if (res.success) {
    // Navigate to dashboard after login
    navigate('/dashboard');
  }
};

// Browser URL changes: /login → /dashboard
// ProtectedRoute allows it (user is logged in)
// Dashboard component appears
```

---

## 📖 Detailed File Explanations

### 🔐 Authentication System

#### **AuthContext.jsx** - The Auth Manager
**Purpose:** Stores user login info globally so any component can access it.

**Think of it like:** A global wallet that holds your ID card and lets everyone check if you're logged in.

```jsx
import { createContext, useState, useEffect } from 'react';

// Create a context (like a broadcasting system)
export const AuthContext = createContext(null);

// Provider component that wraps the app
export const AuthProvider = ({ children }) => {
  // State variables
  const [user, setUser] = useState(null);        // Current user or null
  const [loading, setLoading] = useState(true);  // Loading state for initial check
  
  // On app load, check if user was previously logged in
  useEffect(() => {
    const token = localStorage.getItem('token');           // Get saved JWT
    const u = localStorage.getItem('user');                 // Get saved user
    if (t && u) setUser(JSON.parse(u));                    // Restore user data
    setLoading(false);                                       // Done loading
  }, []);
  
  // Login function
  const login = async (creds) => {
    const { data: res } = await authAPI.login(creds);
    
    if (res.success) {
      // User successfully logged in
      localStorage.setItem('token', res.data.token);        // Save JWT
      localStorage.setItem('user', JSON.stringify(res.data.user));  // Save user
      setUser(res.data.user);                                // Update state
      toast.success(`Welcome back, ${res.data.user.name}!`);  // Show message
    }
    return res;
  };
  
  // Register function
  const register = async (body) => {
    const { data: res } = await authAPI.register(body);
    if (res.success) {
      toast.success('Account created — please log in.');
    }
    return res;
  };
  
  // Logout function
  const logout = () => {
    localStorage.removeItem('token');     // Delete JWT
    localStorage.removeItem('user');      // Delete user data
    setUser(null);                         // Clear state
    toast.success('Logged out');
  };
  
  // Check if user is admin
  const isAdmin = user?.role === 'admin';
  
  // Provide all this data to the entire app
  return (
    <AuthContext.Provider value={{ user, loading, isAdmin, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
```

**How it works in a component:**
```jsx
import { useAuth } from '../hooks/useAuth';

function MyComponent() {
  const { user, isAdmin, logout } = useAuth();
  
  if (!user) return <p>Not logged in</p>;
  
  return (
    <div>
      <p>Hello, {user.name}!</p>
      {isAdmin && <p>You're an admin!</p>}
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

---

#### **useAuth.js** - Access Auth Everywhere
**Purpose:** Custom hook that lets any component access auth data.

```jsx
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside <AuthProvider>');
  return ctx;
};

// Usage:
// const { user, login, logout } = useAuth();
```

**Real-world analogy:** Like a library card that lets you check out books (access auth data).

---

#### **ProtectedRoute.jsx** - The Bouncer
**Purpose:** Only lets logged-in users see certain pages.

```jsx
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../modules/auth/hooks/useAuth';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, loading } = useAuth();
  
  if (loading) return null;  // Still checking if logged in
  
  if (!user) {
    // Not logged in → send to login page
    return <Navigate to="/login" replace />;
  }
  
  if (adminOnly && user.role !== 'admin') {
    // Not an admin → send to dashboard
    return <Navigate to="/dashboard" replace />;
  }
  
  // Logged in and authorized → show the page
  return children;
};

// Usage in routes:
// <Route
//   element={
//     <ProtectedRoute>
//       <Dashboard />
//     </ProtectedRoute>
//   }
// />
```

**Real-world analogy:** Like a nightclub bouncer:
- No ID? → Bounce them to the ID office (login page)
- VIP section? Admin only? → Check if they're admin first

---

### 🔑 API & HTTP Communication

#### **axios.js** - The Messenger with Auto-JWT
**Purpose:** Automatically adds JWT token to every request.

```jsx
import axios from 'axios';

// Create axios instance with base URL
const API = axios.create({
  baseURL: 'http://localhost:5000',
  headers: { 'Content-Type': 'application/json' },
});

// INTERCEPTOR 1: Before request (Add JWT)
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  
  if (token) {
    // Automatically add JWT to Authorization header
    config.headers.Authorization = `Bearer ${token}`;
  }
  
  return config;
});

// INTERCEPTOR 2: After response (Handle 401)
API.interceptors.response.use(
  (res) => res,  // Success → return response
  (err) => {
    // If JWT expired (401 error)
    if (err.response?.status === 401) {
      localStorage.removeItem('token');      // Delete expired JWT
      localStorage.removeItem('user');       // Delete user data
      window.location.href = '/login';       // Send to login
    }
    return Promise.reject(err);  // Return error
  }
);

export default API;
```

**Real-world analogy:** Like a secretary:
- Before sending mail: Automatically includes your business card (JWT)
- After receiving reply: If recipient says "Who are you?" → Get new business card (re-login)

---

#### **auth.js** - Login & Register Requests
**Purpose:** Makes HTTP requests for authentication.

```jsx
import API from './axios';

export const authAPI = {
  // POST request to /api/auth/login with email & password
  login: (data) => API.post('/api/auth/login', data),
  
  // POST request to /api/auth/register with name, email, password
  register: (data) => API.post('/api/auth/register', data),
};

// Usage:
// const { data: res } = await authAPI.login({ email, password });
```

---

#### **task.js** - Task CRUD Operations
**Purpose:** Makes HTTP requests for tasks.

```jsx
import API from './axios';

export const taskAPI = {
  // GET all tasks with pagination
  getAll:   (params) => API.get('/api/tasks', { params }),
  // Example: getAll({ page: 1, limit: 10 })
  
  // GET one task by ID
  getById:  (id) => API.get(`/api/tasks/${id}`),
  
  // POST create new task
  create: (data) => API.post('/api/tasks', data),
  // Example data: { title, description, priority, dueDate, status }
  
  // PUT update existing task
  update: (id, data) => API.put(`/api/tasks/${id}`, data),
  
  // DELETE remove task
  remove: (id) => API.delete(`/api/tasks/${id}`),
};
```

---

### 🎯 Task Management

#### **useTasks.js** - Task State Hook
**Purpose:** Manages all task-related data and operations (fetch, create, update, delete).

```jsx
import { useState, useEffect, useCallback } from 'react';
import { taskAPI } from '../../../api/task';
import toast from 'react-hot-toast';

const useTasks = () => {
  // State variables
  const [tasks, setTasks] = useState([]);              // Array of tasks
  const [loading, setLoading] = useState(true);        // Loading state
  const [pagination, setPagination] = useState({       // Pagination info
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1
  });
  
  // Fetch tasks from backend
  const fetch = useCallback(async (page = 1, limit = 10) => {
    setLoading(true);
    try {
      const { data: res } = await taskAPI.getAll({ page, limit });
      setTasks(res.data || []);                        // Update tasks
      if (res.pagination) {
        setPagination(res.pagination);                 // Update page info
      }
    } catch (err) {
      toast.error('Error loading tasks');
    } finally {
      setLoading(false);
    }
  }, []);
  
  // Run fetch once when component mounts
  useEffect(() => {
    fetch();
  }, [fetch]);
  
  // Go to specific page
  const goToPage = (page) => fetch(page, pagination.limit);
  
  // Create new task
  const createTask = async (body) => {
    const { data: res } = await taskAPI.create(body);
    if (res.success) {
      toast.success('Task created');
      await fetch();                      // Refresh list
    }
    return res;
  };
  
  // Update task
  const updateTask = async (id, body) => {
    const { data: res } = await taskAPI.update(id, body);
    if (res.success) {
      toast.success('Task updated');
      await fetch();                      // Refresh list
    }
    return res;
  };
  
  // Delete task
  const deleteTask = async (id) => {
    const { data: res } = await taskAPI.remove(id);
    if (res.success) {
      toast.success('Task deleted');
      setTasks((prev) => prev.filter((t) => t.id !== id));  // Remove from UI
    }
    return res;
  };
  
  // Return all data and functions
  return {
    tasks,
    loading,
    pagination,
    goToPage,
    refresh: fetch,
    createTask,
    updateTask,
    deleteTask
  };
};

export default useTasks;

// Usage in a component:
// const { tasks, loading, createTask } = useTasks();
```

**Real-world analogy:** Like a store manager:
- **fetch()** = Count inventory (load all tasks)
- **createTask()** = Stock new items (create task)
- **updateTask()** = Change price (edit task)
- **deleteTask()** = Remove old stock (delete task)

---

#### **TaskForm.jsx** - Create/Edit Task Form
**Purpose:** Renders a form to create or edit tasks.

```jsx
import { useState, useEffect } from 'react';
import { STATUS_OPTIONS, PRIORITY_OPTIONS } from '../constants';
import DatePicker from 'react-datepicker';

const TaskForm = ({ initial, onSubmit, onCancel, loading }) => {
  // Form state
  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: null,
    status: 'todo'
  });
  
  // If editing existing task, populate form
  useEffect(() => {
    if (initial) {
      setForm({
        title: initial.title,
        description: initial.description,
        priority: initial.priority,
        dueDate: new Date(initial.due_date),
        status: initial.status,
      });
    }
  }, [initial]);
  
  // Handle input changes
  const handleChange = (e) => {
    setForm((f) => ({
      ...f,
      [e.target.name]: e.target.value
    }));
  };
  
  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();  // Prevent page reload
    onSubmit(form);      // Call parent function with form data
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Task title"
        required
      />
      
      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Task description"
      />
      
      <select name="priority" value={form.priority} onChange={handleChange}>
        {PRIORITY_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      
      <DatePicker
        selected={form.dueDate}
        onChange={(date) => setForm((f) => ({ ...f, dueDate: date }))}
        placeholderText="Due date"
      />
      
      <button type="submit" disabled={loading}>
        {loading ? 'Saving...' : 'Save Task'}
      </button>
      <button type="button" onClick={onCancel}>
        Cancel
      </button>
    </form>
  );
};

export default TaskForm;
```

---

#### **TaskCard.jsx** - Single Task Display
**Purpose:** Shows one task in a card format.

```jsx
const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  return (
    <div className="task-card">
      {/* Priority badge */}
      <span className="badge">
        {task.priority.toUpperCase()}
      </span>
      
      {/* Title and description */}
      <h4>{task.title}</h4>
      {task.description && <p>{task.description}</p>}
      
      {/* Due date */}
      {task.due_date && (
        <span className="date">
          📅 {formatDate(task.due_date)}
        </span>
      )}
      
      {/* Status dropdown */}
      <select
        value={task.status}
        onChange={(e) => onStatusChange(task.id, e.target.value)}
      >
        <option value="todo">To Do</option>
        <option value="in-progress">In Progress</option>
        <option value="done">Done</option>
      </select>
      
      {/* Action buttons */}
      <button onClick={() => onEdit(task)}>✏️ Edit</button>
      <button onClick={() => onDelete(task.id)}>🗑️ Delete</button>
    </div>
  );
};
```

---

### 📊 Dashboard & Pages

#### **Dashboard.jsx** - Main Dashboard Page
**Purpose:** Shows overview of tasks (5 recent, stats, quick create).

**Key parts:**
```jsx
const Dashboard = () => {
  const { tasks, loading, createTask } = useTasks();
  const [modalOpen, setModalOpen] = useState(false);
  
  // Derived state (calculated from tasks)
  const counts = countByStatus(tasks);     // { todo: 5, inProgress: 2, done: 8 }
  const recentTasks = tasks.slice(0, 5);  // Last 5 tasks
  const completionRate = (counts.done / tasks.length) * 100;
  
  return (
    <>
      {/* Navbar */}
      <Navbar title="Dashboard" />
      
      {/* Stats cards showing overview */}
      <StatsCard icon="📋" title="Total" value={tasks.length} />
      <StatsCard icon="✅" title="Done" value={counts.done} />
      
      {/* Quick create button */}
      <button onClick={() => setModalOpen(true)}>+ New Task</button>
      
      {/* Modal for creating task */}
      <Modal open={modalOpen}>
        <TaskForm onSubmit={handleSubmit} onCancel={() => setModalOpen(false)} />
      </Modal>
      
      {/* List of recent tasks */}
      <TaskList tasks={recentTasks} />
    </>
  );
};
```

---

### 🎨 Components (Reusable UI)

#### **Button.jsx** - Reusable Button
```jsx
const Button = ({ 
  children, 
  onClick, 
  loading = false, 
  fullWidth = false,
  type = 'button'
}) => (
  <button
    type={type}
    onClick={onClick}
    disabled={loading}
    className={fullWidth ? 'w-full' : ''}
  >
    {loading ? 'Loading...' : children}
  </button>
);
```

#### **Modal.jsx** - Popup Dialog
```jsx
const Modal = ({ open, onClose, title, children, size = 'md' }) => {
  if (!open) return null;
  
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>{title}</h2>
        <button onClick={onClose}>✕</button>
        <div>{children}</div>
      </div>
    </div>
  );
};
```

#### **Input.jsx** - Reusable Input Field
```jsx
const Input = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  icon,
  required = false
}) => (
  <div>
    <label>{label}</label>
    <div>
      {icon && <span>{icon}</span>}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
      />
    </div>
  </div>
);
```

---

### 🧭 Layout Components

#### **Sidebar.jsx** - Left Navigation Menu
**Purpose:** Shows navigation menu, user can go to different pages.

```jsx
const Sidebar = ({ open, onClose }) => {
  const { user, isAdmin, logout } = useAuth();
  
  return (
    <aside className={open ? 'open' : 'closed'}>
      {/* Brand */}
      <div>
        <span>T</span>
        <span>TaskPro</span>
      </div>
      
      {/* Regular menu */}
      <nav>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/tasks">My Tasks</NavLink>
        <NavLink to="/stats">Statistics</NavLink>
      </nav>
      
      {/* Admin menu (if admin) */}
      {isAdmin && (
        <nav>
          <NavLink to="/admin/users">Users</NavLink>
          <NavLink to="/admin/tasks">All Tasks</NavLink>
        </nav>
      )}
      
      {/* Logout button */}
      <button onClick={logout}>Logout</button>
    </aside>
  );
};
```

#### **Navbar.jsx** - Top Navigation Bar
**Purpose:** Shows page title and user profile.

```jsx
const Navbar = ({ title, subtitle, onMenuClick }) => {
  const { user } = useAuth();
  
  return (
    <header>
      <div>
        <button onClick={onMenuClick}>☰ Menu</button>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      
      {/* User avatar */}
      <div className="avatar">
        {user?.name?.charAt(0).toUpperCase()}
      </div>
    </header>
  );
};
```

---

## 🔐 JWT Authentication Workflow

### What is JWT?

**JWT = JSON Web Token**

A **token** is like a digital ID card:
- You prove your identity once (login)
- You get an ID card (JWT token)
- You show the card for every request (proves who you are)
- Card expires after a while (security)

### JWT Structure

```
Header.Payload.Signature
eyJhbGc...  .eyJzdWI...  .TJVA95...
```

**Header:** What algorithm was used
**Payload:** Who are you (usually user ID, email, role)
**Signature:** Proof that it wasn't tampered with

---

### Complete JWT Flow - Step by Step

#### **1️⃣ User Wants to Login**

```
User opens app → Clicks "Sign In" button
```

#### **2️⃣ User Submits Credentials**

```jsx
// Login.jsx
const handleSubmit = async (e) => {
  e.preventDefault();
  
  // Prepare credentials
  const credentials = {
    email: form.email,        // "user@example.com"
    password: form.password   // "password123"
  };
  
  // Send to backend
  const res = await login(credentials);
};
```

**HTTP Request:**
```
POST http://localhost:5000/api/auth/login

Body (JSON):
{
  "email": "user@example.com",
  "password": "password123"
}

Headers:
Content-Type: application/json
```

#### **3️⃣ Backend Validates Credentials**

Backend checks:
- Does this email exist?
- Is password correct?
- If yes → Create JWT token

#### **4️⃣ Backend Sends JWT in Response**

**HTTP Response:**
```
Status: 200 OK

Body (JSON):
{
  "success": true,
  "data": {
    "user": {
      "id": "user123",
      "name": "John Doe",
      "email": "user@example.com",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ... [long string]"
  }
}
```

#### **5️⃣ Frontend Saves JWT in localStorage**

```jsx
// AuthContext.jsx - login function
const login = async (creds) => {
  const { data: res } = await authAPI.login(creds);
  
  if (res.success) {
    // ✅ Save JWT to browser storage
    localStorage.setItem('token', res.data.token);
    
    // ✅ Save user info to browser storage
    localStorage.setItem('user', JSON.stringify(res.data.user));
    
    // ✅ Update app state
    setUser(res.data.user);
    
    // ✅ Show success message
    toast.success(`Welcome back, ${res.data.user.name}!`);
  }
  
  return res;
};
```

**What's stored:**
```javascript
// localStorage now contains:
localStorage.token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ..."
localStorage.user = '{"id": "user123", "name": "John", ...}'
```

---

#### **6️⃣ Frontend Navigates to Dashboard**

```jsx
// After login succeeds
navigate('/dashboard');

// ProtectedRoute checks:
// 1. Is there a user in state? YES ✅
// 2. Allow navigation

// Dialog shows dashboard
```

#### **7️⃣ Frontend Fetches Tasks (First request with JWT)**

```jsx
// TasksPage.jsx - on mount
useEffect(() => {
  const fetch = async () => {
    // Make GET request
    const { data } = await taskAPI.getAll();
    setTasks(data);
  };
  fetch();
}, []);

// taskAPI.getAll() calls:
// API.get('/api/tasks', { params })
```

**axios Interceptor Automatically Adds JWT:**
```jsx
// axios.js - request interceptor
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');  // Get saved JWT
  
  if (token) {
    // 🔑 Automatically adds JWT to header
    config.headers.Authorization = `Bearer ${token}`;
  }
  
  return config;
});
```

**HTTP Request Sent:**
```
GET http://localhost:5000/api/tasks

Headers:
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ...
Content-Type: application/json
```

#### **8️⃣ Backend Validates JWT**

Backend checks:
- Is JWT in header? YES
- Is signature valid? YES
- Is token expired? NO
- Who is this user? User ID: 123

If valid → Returns tasks. If invalid → Returns 401 error.

#### **9️⃣ Backend Sends Tasks Back**

**HTTP Response:**
```
Status: 200 OK

Body (JSON):
{
  "success": true,
  "data": [
    { "id": 1, "title": "Learn React", "status": "in-progress" },
    { "id": 2, "title": "Build app", "status": "todo" }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 2
  }
}
```

#### **🔟 Frontend Updates UI**

```jsx
// useTasks.js - fetch function
const fetch = async (page = 1, limit = 10) => {
  setLoading(true);
  try {
    const { data: res } = await taskAPI.getAll({ page, limit });
    
    // ✅ Update tasks state
    setTasks(res.data || []);
    
    // ✅ Update pagination state
    if (res.pagination) setPagination(res.pagination);
  } catch (err) {
    toast.error('Error loading tasks');
  } finally {
    setLoading(false);
  }
};

// Component re-renders with new tasks!
```

---

### JWT Handling Features

#### **A. Auto-Attach JWT to Every Request**

```jsx
// axios.js - request interceptor
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  
  return config;
});

// Result: Every API call (GET, POST, PUT, DELETE) has JWT attached
// You don't need to manually add it each time!
```

#### **B. Handle Expired JWT (401 Error)**

```jsx
// axios.js - response interceptor
API.interceptors.response.use(
  (res) => res,  // Success → return response
  (err) => {
    // JWT expired or invalid
    if (err.response?.status === 401) {
      localStorage.removeItem('token');      // Delete expired JWT
      localStorage.removeItem('user');       // Delete user data
      window.location.href = '/login';       // Redirect to login
    }
    return Promise.reject(err);
  }
);

// Result: If JWT expires while using app → auto logout and redirect
```

#### **C. Persist Login on Page Refresh**

```jsx
// AuthContext.jsx - useEffect on mount
useEffect(() => {
  const t = localStorage.getItem('token');
  const u = localStorage.getItem('user');
  
  if (t && u) {
    // User was previously logged in
    setUser(JSON.parse(u));  // Restore user data
  }
  
  setLoading(false);
}, []);

// Result: Close browser tab, open again → Still logged in!
```

---

### Real-World Timeline Example

```
10:00 AM - User opens app
          ↓
          Browser loads app.js
          ↓
          App checks localStorage for token
          ↓
          Finds token → User restored (logged in)
          ↓
          User sees dashboard

10:05 AM - User clicks "Create Task"
          ↓
          Modal opens with TaskForm
          ↓
          User fills form and clicks "Save"
          ↓
          POST /api/tasks with { title, description, ... }
          ↓
          axios interceptor adds JWT to header
          ↓
          Backend validates JWT (still valid)
          ↓
          Backend creates task, returns success
          ↓
          Frontend shows "Task created" toast
          ↓
          Frontend refreshes task list
          ↓
          New task appears on screen

10:30 AM - JWT expires (after 1 hour)
          (Backend may set expiry time)

10:31 AM - User clicks something that needs API call
          ↓
          API request sent with expired JWT
          ↓
          Backend rejects: "401 Unauthorized"
          ↓
          axios interceptor catches 401
          ↓
          localStorage cleared
          ↓
          User redirected to /login
          ↓
          User sees login page, types credentials again
          ↓
          Backend creates NEW JWT
          ↓
          Process repeats!
```

---

## 🔄 How It All Works Together

### Complete User Journey

```
1. USER OPENS APP
   ↓
   main.jsx loads ✓
   HTML shows blank screen
   ↓
   App.jsx wraps everything
   ↓
   providers.jsx sets up:
   - BrowserRouter (routing)
   - AuthProvider (auth system)
   - Toaster (notifications)
   ↓
   routes.jsx checks current URL
   ↓
   URL is "/login" → shows Login component

2. USER NOT LOGGED IN
   ↓
   AuthProvider checks localStorage
   ↓
   No token found → user = null
   ↓
   ProtectedRoute blocks access to private pages
   ↓
   Login page is public → shows to everyone

3. USER SEES LOGIN FORM
   ↓
   Email input renders
   Password input renders
   Sign In button renders
   ↓
   HTML loaded in browser ✓

4. USER TYPES EMAIL
   ↓
   <input onChange={(e) => setEmail(e.target.value)} />
   ↓
   setEmail updates state
   ↓
   React detects change
   ↓
   Component re-renders
   ↓
   Input shows typed text ✓

5. USER TYPES PASSWORD
   ↓
   Same process as email ✓

6. USER CLICKS "SIGN IN"
   ↓
   onClick handler fires
   ↓
   handleSubmit function runs
   ↓
   authAPI.login({ email, password }) called
   ↓

7. REQUEST SENT TO BACKEND
   ↓
   axios interceptor runs
   ↓
   Adds headers: Content-Type, etc. (no JWT yet)
   ↓
   Sends:
   POST http://localhost:5000/api/auth/login
   Body: { email: "...", password: "..." }
   ↓
   Waiting for response...

8. BACKEND PROCESSES
   ↓
   Backend receives email & password
   ↓
   Validates (checks user exists, password correct)
   ↓
   Creates JWT token
   ↓
   Sends back:
   { success: true, data: { user, token } }
   ↓

9. FRONTEND PROCESSES RESPONSE
   ↓
   AuthContext.login() receives response
   ↓
   localStorage.setItem('token', res.data.token) ✓
   localStorage.setItem('user', res.data.user) ✓
   setUser(res.data.user) ✓
   ↓
   State updates → triggers re-render
   ↓
   toast.success("Welcome!") shows notification ✓
   ↓
   navigate('/dashboard') redirects

10. BROWSER URL CHANGES
    ↓
    /login → /dashboard
    ↓
    routes.jsx checks new URL
    ↓
    ProtectedRoute checks: user is logged in? YES ✓
    ↓
    Shows Dashboard component

11. DASHBOARD MOUNTS
    ↓
    useEffect runs:
    useTasks.fetch()
    ↓

12. FETCH TASKS FROM BACKEND
    ↓
    taskAPI.getAll() called
    ↓
    axios interceptor runs
    ↓
    Gets token from localStorage
    ↓
    Adds to header: Authorization: Bearer [token] ✓
    ↓
    Sends:
    GET http://localhost:5000/api/tasks
    Headers: { Authorization: "Bearer ...", ... }
    ↓

13. BACKEND VALIDATES & SENDS TASKS
    ↓
    Backend checks JWT (signature valid? expired? user valid?)
    ↓
    All valid ✓
    ↓
    Returns tasks from database
    ↓

14. FRONTEND UPDATES UI
    ↓
    useTasks.fetch() receives tasks
    ↓
    setTasks(res.data) updates state
    ↓
    Component re-renders ✓
    ↓
    User sees list of tasks ✓

15. USER CREATES NEW TASK
    ↓
    User clicks "+ New Task" button
    ↓
    onClick fires → setModalOpen(true)
    ↓
    Modal appears ✓
    ↓
    TaskForm rendered inside modal
    ↓
    User fills:
    - Title: "Learn React"
    - Priority: "high"
    - Due Date: "2026-03-15"
    - Status: "todo"
    ↓
    User clicks "Save Task"
    ↓

16. CREATE TASK REQUEST
    ↓
    TaskForm.handleSubmit() runs
    ↓
    useTasks.createTask(formData) called
    ↓
    taskAPI.create(formData) called
    ↓
    axios interceptor adds JWT ✓
    ↓
    Sends:
    POST /api/tasks
    Headers: { Authorization: "Bearer ...", ... }
    Body: { title: "Learn React", priority: "high", ... }
    ↓

17. BACKEND CREATES TASK
    ↓
    Backend validates JWT ✓
    ↓
    Backend saves task to database
    ↓
    Returns: { success: true, data: { id, title, ... } }
    ↓

18. FRONTEND HANDLES RESPONSE
    ↓
    toast.success("Task created") ✓
    ↓
    useTasks.fetch() refreshes list
    ↓
    New task appears at top ✓
    ↓
    Modal closes
    ↓

19. USER SEES NEW TASK
    ↓
    TaskCard component shows new task ✓
    ↓
    Can edit, delete, change status ✓

20. USER LOGS OUT
    ↓
    User clicks logout button in sidebar
    ↓
    AuthContext.logout() runs
    ↓
    localStorage.removeItem('token') ✓
    localStorage.removeItem('user') ✓
    setUser(null) ✓
    ↓
    Component re-renders
    ↓
    ProtectedRoute sees user = null
    ↓
    Redirects to /login ✓
    ↓
    User back at login page
```

---

### Data Flow Diagram

```
┌─────────────────────────────────────┐
│         Browser (Frontend)          │
├─────────────────────────────────────┤
│                                     │
│  ┌──────────────────────────────┐   │
│  │   AuthContext (global state) │   │
│  │  - user = { id, name, ... }  │   │
│  │  - login()                   │   │
│  │  - logout()                  │   │
│  └──────────────────────────────┘   │
│           ↓ useAuth hook ↓           │
│                                     │
│  ┌──────────────────────────────┐   │
│  │   Components                 │   │
│  │  - Login.jsx                 │   │
│  │  - Dashboard.jsx             │   │
│  │  - TaskCard.jsx              │   │
│  └──────────────────────────────┘   │
│           ↓ triggers ↓               │
│                                     │
│  ┌──────────────────────────────┐   │
│  │   Hooks                      │   │
│  │  - useTasks.js               │   │
│  │  - useAuth.js                │   │
│  └──────────────────────────────┘   │
│           ↓ calls ↓                  │
│                                     │
│  ┌──────────────────────────────┐   │
│  │   API Functions              │   │
│  │  - auth.js (login, register) │   │
│  │  - task.js (CRUD)            │   │
│  └──────────────────────────────┘   │
│           ↓ uses ↓                   │
│                                     │
│  ┌──────────────────────────────┐   │
│  │   axios.js (HTTP Client)     │   │
│  │  ✓ Auto-attach JWT           │   │
│  │  ✓ Handle 401 errors         │   │
│  └──────────────────────────────┘   │
│           ↓ sends ↓                  │
└──────────┼──────────────────────────┘
           │
      🌐 INTERNET
           │
┌──────────┼──────────────────────────┐
│          ↓ receives                  │
│                                     │
│   ┌──────────────────────────────┐  │
│   │   Backend API Server         │  │
│   │  (Node.js/Express)           │  │
│   └──────────────────────────────┘  │
│           ↓                          │
│   ┌──────────────────────────────┐  │
│   │   Validates JWT              │  │
│   │   Checks database            │  │
│   │   Creates/Updates/Deletes    │  │
│   └──────────────────────────────┘  │
│           ↓                          │
│   ┌──────────────────────────────┐  │
│   │   Database                   │  │
│   │   (MongoDB/PostgreSQL)       │  │
│   └──────────────────────────────┘  │
│           ↓ sends response           │
└──────────┼──────────────────────────┘
           │
      Response JSON
           │
┌──────────┼──────────────────────────┐
│          ↓ received                  │
│                                     │
│  Components update with new data    │
│  User sees changes on screen ✓      │
│                                     │
└─────────────────────────────────────┘
```

---

## 🎓 Key Takeaways for Interview

### What You Should Be Able to Explain:

1. **Frontend Architecture:** "We use React with a modular structure - Auth module, Task module, Stats module"

2. **Component Lifecycle:** "Components mount when loaded, update when state/props change, unmount when leaving"

3. **State Management:** "We use AuthContext for global auth state, hooks for component state, and localStorage for persistence"

4. **API Communication:** "We use axios with an interceptor to automatically attach JWT tokens and handle 401 errors"

5. **JWT Workflow:** "User logs in → gets JWT → stored in localStorage → axios automatically adds to every request → if expires → auto redirect to login"

6. **Routing:** "React Router handles client-side routing, ProtectedRoute checks authentication before showing pages"

7. **Real Example:** "When user creates a task: form updates state → user clicks save → API call with JWT → backend validates → task saved → list refreshes → user sees new task"

---

## 📚 Important Patterns in Code

### Pattern 1: Custom Hooks for Data Logic
```jsx
// useTasks.js - encapsulates all task-related logic
const useTasks = () => {
  // State management
  const [tasks, setTasks] = useState([]);
  
  // API calls
  const fetch = async () => {};
  const createTask = async (data) => {};
  
  // Return everything needed
  return { tasks, loading, fetch, createTask };
};

// Usage in component
const Dashboard = () => {
  const { tasks, createTask } = useTasks();  // Gets everything
};
```

### Pattern 2: Context for Global State
```jsx
// AuthContext - makes auth state accessible everywhere
<AuthProvider>
  <App />
</AuthProvider>

// Any component can use:
const { user, login, logout } = useAuth();
```

### Pattern 3: Interceptors for Cross-Cutting Concerns
```jsx
// axios.js - handles JWT token for all requests
API.interceptors.request.use((config) => {
  // Add JWT to every request automatically
  config.headers.Authorization = `Bearer ${token}`;
  return config;
});
```

### Pattern 4: Conditional Rendering
```jsx
// ProtectedRoute - shows different content based on auth
if (!user) return <Navigate to="/login" />;  // Not logged in
if (adminOnly && !isAdmin) return <Navigate to="/dashboard" />;  // Not admin
return children;  // All checks passed
```

---

## 🚀 Quick Start for New Component

When creating a new component, follow this pattern:

```jsx
import { useState, useEffect } from 'react';

// 1. Import hooks/context
import { useAuth } from '../hooks/useAuth';
import { useYourCustomHook } from '../hooks/useYourCustomHook';

// 2. Define component
function MyComponent() {
  // 3. Declare state
  const [localState, setLocalState] = useState(initialValue);
  
  // 4. Get context data
  const { user } = useAuth();
  const { data, loading } = useYourCustomHook();
  
  // 5. Side effects
  useEffect(() => {
    // Do something when component mounts
  }, []);
  
  // 6. Event handlers
  const handleClick = () => {
    // Do something
  };
  
  // 7. Render
  return (
    <div>
      {loading ? <Loader /> : <Content />}
    </div>
  );
}

export default MyComponent;
```

---

## 📝 Summary Table

| Concept | File | Purpose | Example |
|---------|------|---------|---------|
| **Global Auth** | `AuthContext.jsx` | Manage login state globally | `useAuth()` |
| **HTTP Requests** | `axios.js` | Make API calls with JWT | `API.get(...) ` |
| **API Functions** | `auth.js`, `task.js` | Organize API endpoints | `authAPI.login()` |
| **Task Data** | `useTasks.js` | Fetch/create/update tasks | `useTasks()` |
| **Protected Pages** | `ProtectedRoute.jsx` | Block unauthorized access | `<ProtectedRoute><Dashboard /></ProtectedRoute>` |
| **Forms** | `TaskForm.jsx` | Capture user input | `<TaskForm onSubmit={...} />` |
| **Reusable UI** | `Button.jsx`, `Modal.jsx` | Display components | `<Button>Click</Button>` |
| **Navigation** | `Sidebar.jsx`, `routes.jsx` | Page navigation | `NavLink`, `<Routes>` |
| **State Hook** | `useState` | Local component state | `const [count, setCount]` |
| **Effect Hook** | `useEffect` | Side effects (fetch data) | `useEffect(() => {}, [...])` |

---

## 🎯 What to Tell Interviewer

**"The TaskPro frontend is a React app built with modern patterns. It uses:**

- **Component-based architecture** with reusable UI components
- **Context API** for global authentication state
- **Custom hooks** to encapsulate business logic
- **Axios with interceptors** to handle JWT tokens automatically
- **React Router** for client-side navigation
- **Protected routes** to ensure only authenticated users access private pages

**The main flow is:**
1. User logs in → JWT stored locally
2. Every API request auto-includes JWT
3. Backend validates JWT → authorizes request
4. Response updates component state
5. UI re-renders with new data

**Key features:**
- Auto JWT attachment & 401 handling
- Persistent login (survives page refresh)
- Modular file structure
- Separation of concerns (API, State, UI)
- Real-time form validation & notifications"

---

