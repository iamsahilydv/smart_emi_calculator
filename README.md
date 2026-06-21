# Smart EMI Calculator

A premium, production-ready **Smart EMI Calculator** web application built with **Next.js (App Router)**, **Tailwind CSS**, and **Recharts**. Designed with rich aesthetics, glassmorphism, responsive grids, and high-fidelity micro-interactions to deliver a top-tier fintech user experience.

Developed by: **Sahil**  
Contact Email: [iamsahilydv@gmail.com](mailto:iamsahilydv@gmail.com)  
Website Project: **Built for Digital Heroes** (Links to [https://digitalheroesco.com](https://digitalheroesco.com))

---

## 🚀 Live Demo & Deployment

This application is ready to be deployed on **Vercel** with a single click or command. See [Vercel Deployment Instructions](#-vercel-deployment-instructions) below.

---

## 🛠️ Tech Stack & Features

- **Framework**: Next.js 16 (App Router) & React 19
- **Styling**: Tailwind CSS v4 (Custom theme parameters for fintech colors)
- **Charts/Visualization**: Recharts (Customized interactive Donut chart showing Principal vs Interest percentages)
- **Icons**: React Icons (lucide-react, feather, bootstrap icon suites)
- **Features**:
  - **Instant Calculation**: Auto-recalculates monthly repayments and interest details instantly upon slide or input adjustments.
  - **Dynamic Input Controls**: Text fields with boundaries and synced range sliders for interactive adjustments.
  - **Currency Formatting**: Automatic Indian Rupee formatting (`₹10,00,000` structure) using the `Intl.NumberFormat` API.
  - **Quick Summary Card**: Sleek loan summary detailing input parameters and calculations.
  - **Amortization Schedule**: Table showing Month, EMI, Principal, Interest, and Remaining Balance. Defaults to 12 rows with a smooth expanding "Show More" toggle.
  - **Copy Results**: Instant clipboard action that formats loan calculations for easy sharing.
  - **Download Report**: Generates and downloads a clean text-based `.txt` report file of the calculation.

---

## 📁 Project Structure

```
digital-heros/
├── src/
│   ├── app/
│   │   ├── favicon.ico
│   │   ├── globals.css         # Tailwind v4 configuration, theme, scrollbars
│   │   ├── layout.js           # Document wrapper & SEO metadata
│   │   └── page.js             # Main dashboard logic and orchestrator
│   ├── components/
│   │   ├── AmortizationTable.jsx  # Repayment schedule with pagination
│   │   ├── CalculatorInput.jsx   # Inputs, sliders, reset and validate buttons
│   │   ├── ChartSection.jsx      # Recharts Pie/Donut visualization
│   │   ├── Footer.jsx            # Mandatory contact credits & Digital Heroes button
│   │   ├── Header.jsx            # Hero logo banner
│   │   └── LoanSummaryCard.jsx   # Dynamic quick metrics
│   └── utils/
│       └── calculations.js       # EMI calculation & INR formatting utils
├── eslint.config.mjs             # Lint configurations
├── jsconfig.json                 # Next.js paths config
├── next.config.mjs               # Next.js server configs
├── package.json                  # Dependencies & scripts
├── postcss.config.mjs            # Tailwind compiler settings
└── README.md                     # Documentation
```

---

## 📐 EMI Formula

The EMI is calculated using the reducing balance method formula:

$$EMI = \frac{P \times R \times (1+R)^N}{(1+R)^N - 1}$$

Where:
- **P** = Principal Loan Amount
- **R** = Monthly Interest Rate (Annual Rate / 12 / 100)
- **N** = Loan Tenure in Months (converted from Years if selected)

---

## 💻 Local Development

Follow these steps to run the application locally on your machine.

### Prerequisites

Ensure you have **Node.js** (v18.x or above recommended) and **npm** installed.

### 1. Install Dependencies

In the project root, run:
```bash
npm install
```

### 2. Run the Development Server

Start the local server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 3. Build for Production

Compile and optimize the project:
```bash
npm run build
```

Verify build output by previewing it locally:
```bash
npm run start
```

---

## 🛠️ GitHub Push Instructions

Follow these steps to upload your repository to GitHub:

1. **Initialize Local Git Repository** (if not already done):
   ```bash
   git init
   ```

2. **Add Files to Staging**:
   ```bash
   git add .
   ```

3. **Commit Changes**:
   ```bash
   git commit -m "feat: complete production-ready Smart EMI Calculator in Next.js"
   ```

4. **Create a Repository on GitHub**:
   - Go to [GitHub](https://github.com) and create a new repository (do not initialize it with README or gitignore).

5. **Link and Push**:
   Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual details:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

---

## ☁️ Vercel Deployment Instructions

Next.js projects deploy natively and seamlessly on **Vercel**.

### Option 1: Deploy via Vercel GitHub Integration (Recommended)
1. Push your project to GitHub (following the steps above).
2. Log into your [Vercel Account](https://vercel.com).
3. Click **Add New** > **Project**.
4. Import your GitHub repository.
5. Vercel will auto-detect Next.js. Keep default build settings (Framework Preset: **Next.js**, Build Command: `npm run build`, Output Directory: `.next`).
6. Click **Deploy**. Your app will be live on a free `vercel.app` subdomain within a minute!

### Option 2: Deploy via Vercel CLI
If you prefer deploying directly from your terminal:

1. Install Vercel CLI globally:
   ```bash
   npm install -g vercel
   ```

2. Log in to Vercel:
   ```bash
   vercel login
   ```

3. Initialize and deploy (run in the project root):
   ```bash
   vercel
   ```
   Follow the terminal prompts (choose defaults for project settings, project name, etc.).

4. Deploy to production:
   ```bash
   vercel --prod
   ```
