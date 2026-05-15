<img src="./public/favicon.png" width="60" />

# ✧･ﾟ: ✧･ﾟ: VANLIFE :･ﾟ✧:･ﾟ✧
## 2025

[Live Site →](https://vanlife-erre-ene-erre.netlify.app/) 

A van rental platform (similar to Airbnb or Uber, somehow?) where users can browse and list campervans for holiday rentals. Built as part of Scrimba's Advanced React course to demonstrate React Router capabilities and modern React patterns.

> **Note:** This is a educational project — accounts and bookings are simulated for demonstration purposes.

---

## ✨ Key Features

- **Browse vans** with filterable categories (luxury, rugged, simple)
- **Detailed van pages** with dynamic routing
- **User authentication** with protected routes
- **Host dashboard** for van owners to manage their listings
- **Responsive design** following Figma specifications
- **Firebase integration** for data persistence

**Demo Credentials:**
- Email: `b@b.com`
- Password: `p123`

---

## 🛠 Tech Stack

**Frontend:**
- React 18
- React Router v6 (nested routes, protected routes, dynamic routing)
- Vanilla CSS (hand-coded from Figma designs)
- JavaScript (ES6+)

**Backend & Data:**
- Firebase Firestore (read-only database for demo purposes) seeded with sample van listings
- Mirage.js (API mocking during development)

**Deployment:**
- Netlify (continuous deployment)
- GitHub for version control

---

## 🎯 Technical Highlights

### React Router Implementation

**Nested Routes & Layouts:**
```javascript
}>
  } />
  } />
  } />
  
  }>
    } />
    } />
    } />
    }>
      } />
      } />
      } />
    
  

```

**Protected Routes:**
Implemented authentication wrapper to restrict access to host dashboard:
```javascript
}>
  }>
    {/* Protected host routes */}
  

```

**Search Params for Filtering:**
Used URL search parameters to maintain filter state across navigation:
```javascript
const [searchParams, setSearchParams] = useSearchParams()
const typeFilter = searchParams.get("type")
```

### Key Learning Outcomes

- **Dynamic routing** with URL parameters (`:id`)
- **Nested routes** with `<Outlet />` for shared layouts
- **Protected routes** with authentication checks
- **Search parameters** for stateful filtering
- **Form handling** with React Router's `<Form>` component
- **Error boundaries** and 404 handling
- **Navigation state** with `useLocation` and `Navigate`
- **Outlet context** for passing data to nested routes

---

## 💭 Design & Development Approach

**Design Implementation:**
Rather than copying pre-written CSS, I hand-coded all styles following the provided Figma designs. This approach strengthened my ability to:
- Translate design specs to CSS
- Maintain consistent spacing and typography systems
- Build responsive layouts without frameworks

**Learning Focus:**
This project prioritized understanding React Router's architecture and patterns over building a production-ready application. The simulated backend and authentication demonstrate routing concepts while keeping the scope manageable.

---

## 🧩 Challenges & Solutions

**Challenge:** Maintaining filter state when navigating between pages
**Solution:** Used URL search parameters with React Router's `useSearchParams` hook to persist filters in the URL

**Challenge:** Protecting host routes from unauthenticated users
**Solution:** Created an `AuthRequired` wrapper component that checks authentication and redirects to login with state preservation

**Challenge:** Managing nested route data (van details across multiple tabs)
**Solution:** Leveraged `useOutletContext` to share data between parent and nested child routes

---

## 📚 Course Context

Built as the capstone project for [Scrimba's Advanced React course](https://scrimba.com), which covers:
- React Router v6 deep dive
- Modern React patterns and hooks
- Real-world application architecture
- Firebase integration basics

---

**Development:** [Rodrigo Nava Ramírez](https://erre-ene-erre.org/)  
**Design:** Scrimba curriculum  
**Course:** Bob Ziroll, Scrimba

---

## 📄 License

Educational project — Course content © Scrimba, implementation by Rodrigo Nava Ramírez
