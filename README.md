# 🚀 Sellio

A modern full-stack classifieds application built with **React**, **TypeScript**, **Express**, **TanStack Query**, and **Feature-Sliced Design (FSD)**.

Sellio allows users to browse, create, edit, and manage advertisements across multiple categories with a clean, responsive interface. The application also includes AI-powered tools for generating advertisement descriptions and estimating market prices.

> **Note:** AI features require a locally running Ollama instance.

---

## ✨ Features

### Advertisements

* Browse all advertisements
* View advertisement details
* Create new advertisements
* Edit existing advertisements
* Automatic validation of required fields
* Missing fields detection

### Search & Filtering

* Search by title
* Filter by category
* Filter advertisements requiring revision
* Sort advertisements
* Pagination
* Grid / List view switching

### AI Assistant

* Generate advertisement descriptions
* Estimate market price
* Display recommended selling price
* Display estimated market price ranges
* Apply AI recommendations directly to the form

### User Experience

* Responsive layout
* Modern UI built with shadcn/ui
* Fast client-side navigation
* Form validation
* Server state caching with TanStack Query

---

## 🏗 Architecture

The frontend follows **Feature-Sliced Design (FSD)** principles.

Application logic is separated into independent layers:

* App
* Pages
* Widgets
* Features
* Entities
* Shared

The backend is built with **Express** and exposes a REST API used by the frontend.

---

## 🛠 Tech Stack

### Frontend

* **Core:** React 19, TypeScript, Vite
* **Architecture:** Feature-Sliced Design (FSD)
* **State:** TanStack Query
* **Routing:** React Router
* **Forms & Validation:** React Hook Form, Zod
* **Styling:** Tailwind CSS v4
* **UI:** shadcn/ui
* **Networking:** Axios
* **Icons:** Lucide React

### Backend

* Node.js
* Express
* SQLite
* Zod

### AI

* Ollama
* Llama 3

---

## 📊 Functionality

### Advertisement Catalog

Supports:

* Search
* Filtering
* Sorting
* Pagination
* Grid / List view

### Advertisement Details

Displays:

* Advertisement information
* Price
* Publication dates
* Characteristics
* Missing required fields
* Description

### Advertisement Editor

Supports:

* Editing all advertisement fields
* Validation
* AI-generated descriptions
* AI-powered price estimation

---

## 🚀 Getting Started

### Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd sellio
```

### Backend

```bash
cd backend
npm install
npm start
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 🤖 AI Integration

AI functionality is powered by **Ollama**.

To use AI features:

* Install Ollama
* Download the required model (e.g. `llama3`)
* Start the Ollama server

Without Ollama, the application works normally, but AI-powered description generation and price estimation will be unavailable.
