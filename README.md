# Saucedemo-Playwright

This project contains an automated end-to-end test using Playwright with JavaScript on the demo website https://www.saucedemo.com/.

## ✔️ Test Scenario Covered

1. Logs in with valid credentials  
2. Adds one product to the cart  
3. Verifies the product name in the cart  
4. Logs out successfully  

This confirms that the main shopping flow works as expected.

---

## 🚀 Tech Stack

- Playwright (JavaScript)  
- Node.js  
- VS Code  

---

## 📁 Project Structure

Saucedemo-Playwright/
│
├── tests/
│   └── saucedemo.spec.js
│
├── playwright.config.js
├── package.json
└── .gitignore

---

## 🔧 Installation & Setup

### 1. Clone the repository
git clone https://github.com/<your-username>/Saucedemo-Playwright.git  
cd Saucedemo-Playwright

### 2. Install dependencies
npm install

### 3. Install Playwright browsers
npx playwright install

---

## ▶️ Running the Test

### Run all tests
npx playwright test

### Run in headed mode
npx playwright test --headed

### Run only the Saucedemo test
npx playwright test tests/saucedemo.spec.js --headed

---

## 📝 Test Flow Summary

- Open the SauceDemo website  
- Log in with valid username and password  
- Add “Sauce Labs Backpack” to the cart  
- Go to the cart  
- Confirm the product name  
- Open the menu  
- Log out  
- Ensure the login page appears again  

---

## 📬 Author

Aurnab Biswas  
Project: Saucedemo-Playwright
