# **Invoice Management Application — Stage 2 Task**

## 📌 **Project Overview**

This project is a **full-stack Invoice Management Application** built as part of the **HNG Internship Stage 2 Task**. The goal was to develop a **production-ready, responsive, and accessible invoice system** that allows users to manage invoices efficiently while strictly adhering to the provided specifications and design guidelines.

The application supports complete invoice lifecycle management — from creation to payment — while maintaining a clean UI/UX, robust validation, and persistent state management.

---

## 🎯 **Core Objective Achieved**

This application fully implements all required functionalities:

* ✅ Create invoices
* ✅ Read/View invoices
* ✅ Update invoices
* ✅ Delete invoices
* ✅ Save drafts
* ✅ Mark invoices as paid
* ✅ Filter invoices by status
* ✅ Toggle between light and dark mode
* ✅ Fully responsive UI
* ✅ Persistent data storage

---

## 🧾 **Features Breakdown**

### 🔹 **1. Full CRUD Functionality**

I implemented a complete **CRUD system**:

#### ➤ Create

* Users can create invoices via a structured form
* Supports dynamic invoice items (add/remove items)
* Includes validation before submission

#### ➤ Read

* Invoice list displays all invoices
* Each invoice can be clicked to view full details

#### ➤ Update

* Existing invoices can be edited
* Changes persist immediately after submission

#### ➤ Delete

* Users can delete invoices
* A confirmation modal prevents accidental deletion

---

### 🔹 **2. Form Validation**

Robust validation ensures data integrity:

* Required fields enforced (Client Name, Email, etc.)
* Email format validation
* At least one invoice item required
* Quantity and price must be **positive numbers**
* Error feedback:

  * Inline error messages
  * Visual error states (border highlights)
* Form submission is blocked if validation fails

---

### 🔹 **3. Invoice Status Flow**

Each invoice follows a strict status lifecycle:

* **Draft**

  * Can be saved without full validation
  * Editable at any time

* **Pending**

  * Default state for submitted invoices

* **Paid**

  * Can only be set from Pending
  * Cannot revert back to Draft

#### ✔ Status is reflected in:

* Invoice list
* Invoice detail view
* Status badge styling (color-coded)

---

### 🔹 **4. Filtering System**

Users can filter invoices using an intuitive UI:

* Filter options:

  * All
  * Draft
  * Pending
  * Paid

#### ✔ Behavior:

* Real-time filtering
* Multiple filters supported
* Empty state displayed when no results match

---

### 🔹 **5. Light & Dark Mode**

A global theme system was implemented:

* Toggle between light and dark modes
* Theme persists using **LocalStorage**
* All components adapt dynamically
* Ensured **WCAG-compliant contrast ratios**

---

### 🔹 **6. Fully Responsive Design**

The UI is optimized across all screen sizes:

* 📱 Mobile (320px+)
* 📲 Tablet (768px+)
* 💻 Desktop (1024px+)

#### ✔ Key considerations:

* Fluid layouts using Flexbox/Grid
* Mobile-friendly forms
* No horizontal overflow
* Proper spacing and hierarchy

---

### 🔹 **7. Interactive & Hover States**

All interactive elements include visual feedback:

* Buttons
* Links
* Invoice cards
* Filters
* Form inputs

This enhances usability and accessibility.

---

## 🧩 **Architecture & Structure**

The project follows a **modular and scalable React architecture**:

```
src/
│
├── components/invoice
│   ├── InvoiceCard.jsx
│   ├── InvoiceForm.jsx
│   ├── StatusBadge.jsx
│   ├── FilterDropdown.jsx
│   ├── InvoiceDetail.jsx
|
├── components/layout
│   ├── MobileHeader.jsx
│   ├── Sidebar.jsx
│
├── context/
│   ├── ThemeContext.jsx
│   ├── InvoiceContext.jsx
│
├── lib/
|   ├── supabase.js
│
├── context/
│   ├── ThemeContext.jsx
│   ├── InvoiceContext.jsx
│
├── App.jsx
└── main.jsx
```

---

## ⚙️ **Tech Stack & Libraries Used**

### 🖥️ Frontend

* **React (Vite)**
* **Context API** (state management)
* **CSS / TailwindCSS (optional depending on your build)**

### 🧠 State Management

* React Context + Hooks

### 💾 Data Persistence

* **LocalStorage & Supabase**

  * Stores invoices
  * Stores theme preference

### 🔧 Utilities

* Custom validation logic
* Helper functions for formatting and calculations

---

## 🔙 **Backend (Optional Implementation)**

While the project supports LocalStorage persistence, I also structured the app in a way that allows easy backend integration using:

* Supabase Integration to store, CRUD Scalability
* API abstraction layer for scalability

---

## 🧪 **Acceptance Criteria — Fully Met**

| Requirement              | Status |
| ------------------------ | ------ |
| CRUD functionality       | ✅      |
| Form validation          | ✅      |
| Status logic             | ✅      |
| Filtering                | ✅      |
| Theme toggle persistence | ✅      |
| Responsive layout        | ✅      |
| Clean architecture       | ✅      |
| No console errors        | ✅      |
| Accessibility compliance | ✅      |

---

## ♿ **Accessibility Implementation**

Accessibility was a core focus:

* ✅ Semantic HTML (`<section>`, `<form>`, `<button>`)
* ✅ Proper `<label>` usage
* ✅ Keyboard navigability
* ✅ Modal:

  * Focus trapping
  * ESC to close
* ✅ ARIA attributes where necessary
* ✅ Color contrast meets WCAG AA standards

---

## 🚀 **How I Built This Project**

My approach was structured and iterative:

### 1. **Understanding Requirements**

* Carefully analyzed all acceptance criteria
* Broke features into manageable components

### 2. **Component-Driven Development**

* Built reusable UI components first
* Ensured separation of concerns

### 3. **State & Logic Design**

* Centralized invoice state using Context API
* Designed predictable state transitions

### 4. **Validation & UX**

* Focused heavily on form experience
* Implemented real-time feedback

### 5. **Persistence Layer**

* Integrated LocalStorage early
* Ensured data survives reloads

### 6. **Polishing & Optimization**

* Added animations and hover states
* Tested responsiveness across devices
* Eliminated console warnings/errors

---

## 📦 **Setup Instructions**

```bash
# Clone repository
git clone https://github.com/hng-internship14/stage-2-invoice-app

# Navigate into project
cd stage-2-invoice-app

# Install dependencies
npm install

# Start development server
npm run dev
```

---

## 🌐 **Live Demo**

👉 [https://stage-2-invoice-app.vercel.app/]

---

## 📁 **GitHub Repository**

👉 [https://github.com/hng-internship14/stage-2-invoice-app]

---

## ⚖️ **Trade-offs & Decisions**

* Chose **Context API over Redux** for simplicity and scalability
* Used **Supabase** backend integration for faster implementation
* Prioritized **clean architecture** over adding unnecessary libraries

---

## 🚧 **Future Improvements**

* 🔹 Backend integration (Node.js + MongoDB/PostgreSQL)
* 🔹 Authentication system
* 🔹 PDF invoice export
* 🔹 Email sending functionality
* 🔹 Advanced analytics dashboard

---

## 🎉 **Conclusion**

This project demonstrates a **complete, production-level implementation** of an invoice management system, combining:

* Clean architecture
* Strong UX/UI principles
* Robust validation
* Full responsiveness
* Accessibility compliance

It fully satisfies all Stage 2 requirements and is built with scalability in mind.

---

**@codespacecadet**

---
