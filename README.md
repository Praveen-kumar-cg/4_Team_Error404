# Billtrack

Billtrack is a digital invoice tracking platform designed to improve transparency, accountability, and efficiency in government payment processes.

Small vendors supplying goods to government offices often experience delayed payments without knowing where their invoices are pending. Billtrack addresses this problem by allowing vendors and government officers to track invoices across five processing desks, identify the responsible officer, monitor holding durations, and receive warnings before the 45-day payment deadline is exceeded.

## Tagline

**Every Invoice. Every Desk. On Time.**

## Problem Statement

Government invoices pass through multiple processing desks before payment is completed. Although payment is due within 45 days in our challenge, vendors often experience significant delays due to limited visibility and inefficient communication.

Billtrack aims to solve this problem through transparent invoice tracking, deadline monitoring, and officer accountability.

## Getting Started

To begin with the project, clone the repository onto your device.

```bash
[git clone YOUR_GITHUB_REPOSITORY_LINK](https://github.com/bhavesh-rathod-2006/4_Team_Error404)
```

- Open the project folder in Visual Studio Code.
- Install the Live Server extension.
- Open index.html using Live Server.
- Configure Firebase if shared database functionality is required.

## Tech Stack

### Frontend

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- JavaScript DOM Manipulation
- CSS Grid
- CSS Flexbox
- SVG


### Development Tools

- Visual Studio Code
- Git
- GitHub
- Claude
- Vercel
  

### Deployment

- [Add Hosting Platform]

## Pages

- Home Page
- Login and Registration Page
- Vendor Dashboard
- Officer Dashboard
- Administrator Dashboard
- Invoice Submission
- Invoice Tracking Page
- Notification Center
- Message for conectivity

## Features

- Premium and user-friendly UI/UX design.
- Vendor, Officer, and Administrator workspaces.
- Digital invoice submission.
- Unique invoice tracking ID.
- Five-desk invoice tracking system.
- Responsible officer identification.
- Automatic 45-day payment deadline calculation.
- Desk-wise processing duration monitoring.
- Deadline warnings and overdue indicators.
- Invoice activity history.
- Invoice search and filtering.
- Graphical representation of processing delays.
- Light and Dark Mode.
- Responsive design for mobiles, tablets, laptops, and desktops.

## Five-Desk Invoice Workflow

| Desk | Processing Stage | Proposed Time Limit |
|------|------------------|---------------------|
| 1 | Invoice Receiving | 3 Days |
| 2 | Goods Verification | 7 Days |
| 3 | Accounts Verification | 10 Days |
| 4 | Approval Authority | 10 Days |
| 5 | Treasury and Payment | 15 Days |
| | Total | 45 Days |

The individual desk time limits are configurable prototype assumptions.

## Functionalities

### Vendor

- Submit new invoices.
- Generate unique invoice tracking IDs.
- Track invoice processing status.
- View the current responsible officer.
- Monitor payment deadlines.
- Receive in-app deadline warnings.
- View invoice activity history.
- Search and filter invoices.

### Government Officer

- View assigned invoices.
- Monitor pending invoices.
- Approve and forward invoices.
- Return invoices for correction.
- Add processing remarks.
- Monitor desk-wise deadlines.
- Record payment completion at the final desk.

### Administrator

- Monitor submitted invoices.
- View pending and completed payments.
- Identify processing bottlenecks.
- Monitor officer workload.
- Analyze desk-wise processing durations.
- View invoice statistics and activity history.

## Deadline Monitoring System

Billtrack uses a dual deadline monitoring system:

- Overall payment deadline of 45 days.
- Individual processing deadline for each desk.

Invoices are categorized into the following statuses:

- On Track
- At Risk
- Overdue
- Returned for Correction
- Paid

The system uses JavaScript-based calculations to identify approaching deadlines and processing delays.

## Project Architecture

```text
Vendor
   |
Invoice Submission
   |
Invoice Receiving
   |
Goods Verification
   |
Accounts Verification
   |
Approval Authority
   |
Treasury and Payment
   |
Payment Completion
```

## MVP Scope

- Digital invoice submission.
- Five-desk invoice processing.
- Invoice tracking and officer identification.
- Processing duration calculations.
- Deadline monitoring and warnings.
- Invoice activity history.
- Payment completion recording.

## Features to be Implemented in Future

- AI-powered invoice delay analysis.
- Automated email and SMS notifications.
- English language.
- Invoice document uploads.
- Government payment system integration.
- Automated escalation to senior officers.
- Advanced payment delay analytics.
- Mobile application.

## Limitations

- The application is a hackathon prototype.
- Demonstration records contain fictional data.
- LocalStorage mode does not synchronize data across devices.
- Recording payment completion does not transfer actual money.
- In-app deadline warnings are not background SMS or email alerts.
- Individual desk deadlines are proposed prototype limits.

## Contribution

- Bhavesh Rathod 
- Praveen Kumar
- Kaustav Mondal
- Praveen Prajapati

## Team Details

- Team Name: Error404
- Hackathon: HackManthan 2026
- Organized By: CodingGita
- Project Name: Billtrack
- Date: 4 December 2026

## Deployed Link

[Add Your Deployed Website Link]

## GitHub Repository

[[Add Your GitHub Repository Link]](https://github.com/bhavesh-rathod-2006/4_Team_Error404)

## Demo Video

[Add Your Explanatory Demo Video Link]

## Final Commit ID

[Add Your Final GitHub Commit ID]

## Screenshots

### Home Page — Light Mode

![Home Page](./screenshots/home-light.png)

### Home Page — Dark Mode

![Dark Mode](./screenshots/home-dark.png)

### Login and Registration Page

![Login Page](./screenshots/login.png)

### Vendor Dashboard

![Vendor Dashboard](./screenshots/vendor.png)

### Invoice Submission

![Invoice Submission](./screenshots/submit-invoice.png)

### Invoice Tracking Page

![Invoice Tracking](./screenshots/tracking.png)

### Officer Dashboard

![Officer Dashboard](./screenshots/officer.png)

### Administrator Dashboard

![Admin Dashboard](./screenshots/admin.png)

### Deadline Monitoring and Analytics

![Analytics](./screenshots/analytics.png)

### Mobile Responsive View

![Mobile View](./screenshots/mobile.png)

---

## 🤝 Connect - With - Contributors

### 👨‍💻 Bhavesh Rathod

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/bhavesh-rathod-2006)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/bhavesh-cg/)

### 👨‍💻 Praveen Kumar

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Praveen-kumar-cg)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/praveen-kumar-0670b5417/)

### 👨‍💻 Kaustav Mondal

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/kaustav-mondal-cg)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/kaustav-mondal-3b3518418/)

### 👨‍💻 Praveen Prajapati

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/PraveenPrajapati03)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/praveen-prajapati-62b128427/)

 
---
**Billtrack — Bridging the gap between invoices and timely payments.**

Made with dedication at HackManthan 2026.
