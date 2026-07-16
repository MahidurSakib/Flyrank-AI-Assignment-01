# 🤖 AI Chat Widget Settings

A responsive **Chat Widget Settings Form** built with **HTML, CSS, and JavaScript** as part of the **FlyRank AI Internship – Front-end AI Engineering Track**.

This project demonstrates how structured AI prompting, validation, accessibility, and manual code review can improve software quality compared to using a single vague prompt.

---

## 📌 Project Overview

The application allows users to configure an AI chat widget through an interactive settings panel while viewing the changes in real time.

Users can customize:

- 🤖 Bot Name
- 💬 Welcome Message
- 🎨 Theme (Light / Dark / System)
- 📍 Widget Position (Bottom Right / Bottom Left)

A live preview updates instantly as the user changes the settings.

---

## ✨ Features

- Responsive user interface
- Live widget preview
- Form validation
- Character counter
- LocalStorage support
- Accessible form labels
- Keyboard-friendly controls
- Disabled Save button until all required fields are valid
- Inline validation messages
- Reset functionality

---

## 🛠️ Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Local Storage API

---

## 📂 Project Structure

```
.
├── index.html
├── settings-form.css
├── settings-form.js
├── README.md
├── WORKFLOW.md
├── CLAUDE.md
├── LICENSE
└── .gitignore
```

---

## 🌿 Branches

This repository contains two implementation approaches required by the FlyRank assignment.

### `round1-vague`

The feature generated using a simple AI prompt with minimal guidance.

Example prompt:

> Build a chat widget settings form.

---

### `round2-structured`

The feature generated using a structured engineering prompt including:

- Functional requirements
- Validation rules
- Accessibility requirements
- Responsive layout
- Verification instructions

This version includes significantly better usability and code quality.

---

## ♿ Accessibility

The project follows basic accessibility practices including:

- Proper `<label>` elements
- Keyboard accessible controls
- Visible focus states
- Inline validation feedback
- Semantic form structure

---

## ✅ Validation Rules

### Bot Name

- Required
- Minimum 3 characters
- Maximum 40 characters

### Welcome Message

- Required
- Minimum 10 characters
- Maximum 200 characters

---

## 💾 Data Persistence

Settings are stored using the browser's **Local Storage API**, allowing user preferences to remain available after refreshing the page.

---

## 📖 Learning Outcomes

This assignment demonstrates the difference between:

- Using AI with a vague prompt
- Directing AI using precise engineering specifications

The comparison is documented in **WORKFLOW.md**, where both implementations are evaluated based on:

- Correctness
- Accessibility
- Edge cases
- Review effort
- AI mistakes identified during testing

---

## 🚀 Getting Started

Clone the repository:

```bash
git clone https://github.com/MahidurSakib/Flyrank-AI-Assignment-01.git
```

Open the project folder and launch `index.html` using **Live Server** (or any local web server).

---

## 👨‍💻 Author

**S M Mahidur Rahman**

FlyRank AI Internship  
Front-end AI Engineering Track

---

## 📄 License

This project is licensed under the MIT License.
