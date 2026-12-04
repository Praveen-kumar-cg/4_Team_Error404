<div align="center">

# 🧾 Billtrack

### ✨ Every Invoice. Every Desk. On Time. ✨

A digital invoice tracking platform that brings **transparency**, **accountability** and **efficiency** to government payment processes.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

![Hackathon](https://img.shields.io/badge/HackManthan-2026-8A2BE2?style=flat-square)
![Team](https://img.shields.io/badge/Team-Error404-red?style=flat-square)
![Status](https://img.shields.io/badge/Status-Prototype-orange?style=flat-square)

[📌 Problem](#problem) •
[🚀 Setup](#setup) •
[🌟 Features](#features) •
[🔄 Workflow](#workflow) •
[📸 Screenshots](#screenshots) •
[🤝 Team](#contributors)

</div>

---

## 📖 About the Project

Small vendors supplying goods to government offices often face delayed payments without knowing where their invoices are pending.

**Billtrack** lets vendors and government officers track invoices across **five processing desks**, identify the responsible officer, monitor holding durations and receive warnings before the **45-day payment deadline** is exceeded.

---

<a id="problem"></a>

## 📌 Problem Statement

Government invoices pass through multiple processing desks before payment is completed. Although payment is due within 45 days in our challenge, vendors often experience significant delays due to limited visibility and inefficient communication.

> 💡 **Our Solution:** Transparent invoice tracking, deadline monitoring and officer accountability.

---

<a id="setup"></a>

## 🚀 Getting Started

**1️⃣ Clone the repository**

```bash
git clone https://github.com/bhavesh-rathod-2006/4_Team_Error404.git
cd 4_Team_Error404
```

**2️⃣** Open the project folder in **Visual Studio Code**.

**3️⃣** Install the **Live Server** extension.

**4️⃣** Open `index.html` using Live Server.

**5️⃣** Configure **Firebase** if shared database functionality is required.

---

## 🛠️ Tech Stack

| Category | Technologies |
|:--|:--|
| 🎨 **Frontend** | HTML5, CSS3, Vanilla JavaScript (ES6+) |
| 🧩 **UI and Logic** | DOM Manipulation, CSS Grid, CSS Flexbox, SVG |
| 🧰 **Development Tools** | Visual Studio Code, Git, GitHub, Claude, Vercel |


---
### Deployment

- https://bill-track-project.vercel.app/

  ---

## 🗂️ Pages

| | | |
|:--|:--|:--|
| 🏠 Home Page | 🔐 Login and Registration | 🏪 Vendor Dashboard |
| 👮 Officer Dashboard | 👑 Administrator Dashboard | 📝 Invoice Submission |
| 📍 Invoice Tracking | 🔔 Notification Center | 💬 Connectivity Message |

---

<a id="features"></a>

## 🌟 Features

| | |
|:--|:--|
| 💎 Premium, user-friendly UI/UX | 👥 Vendor, Officer and Admin workspaces |
| 📤 Digital invoice submission | 🆔 Unique invoice tracking ID |
| 🗃️ Five-desk invoice tracking | 🧑‍💼 Responsible officer identification |
| 📅 Automatic 45-day deadline calculation | ⏱️ Desk-wise duration monitoring |
| ⚠️ Deadline warnings and overdue indicators | 📜 Invoice activity history |
| 🔍 Invoice search and filtering | 📊 Graphs of processing delays |
| 🌗 Light and Dark Mode | 📱 Responsive on all devices |

---

## 👥 User Roles

<details open>
<summary><b>🏪 Vendor</b></summary>

- Submit new invoices.
- Generate unique invoice tracking IDs.
- Track invoice processing status.
- View the current responsible officer.
- Monitor payment deadlines.
- Receive in-app deadline warnings.
- View invoice activity history.
- Search and filter invoices.

</details>

<details>
<summary><b>👮 Government Officer</b></summary>

- View assigned invoices.
- Monitor pending invoices.
- Approve and forward invoices.
- Return invoices for correction.
- Add processing remarks.
- Monitor desk-wise deadlines.
- Record payment completion at the final desk.

</details>

<details>
<summary><b>👑 Administrator</b></summary>

- Monitor submitted invoices.
- View pending and completed payments.
- Identify processing bottlenecks.
- Monitor officer workload.
- Analyze desk-wise processing durations.
- View invoice statistics and activity history.

</details>

---

<a id="workflow"></a>

## 🔄 Five-Desk Invoice Workflow

| Desk | Processing Stage | Time Limit |
|:--:|:--|:--:|
| 1️⃣ | 📥 Invoice Receiving | 3 Days |
| 2️⃣ | 📦 Goods Verification | 7 Days |
| 3️⃣ | 🧮 Accounts Verification | 10 Days |
| 4️⃣ | ✅ Approval Authority | 10 Days |
| 5️⃣ | 🏦 Treasury and Payment | 15 Days |
| | **Total** | **45 Days** |

> ℹ️ The individual desk time limits are configurable prototype assumptions.

---

## ⏰ Deadline Monitoring System

Billtrack uses a **dual deadline monitoring system**:

- 🗓️ An overall payment deadline of **45 days**.
- ⏳ An individual processing deadline for **each desk**.

JavaScript-based calculations identify approaching deadlines and processing delays.

| Status | Indicator |
|:--|:--:|
| On Track | 🟢 |
| At Risk | 🟡 |
| Overdue | 🔴 |
| Returned for Correction | 🟠 |
| Paid | ✅ |

---

## 🏗️ Project Architecture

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

## 🎯 MVP Scope

- ✔️ Digital invoice submission
- ✔️ Five-desk invoice processing
- ✔️ Invoice tracking and officer identification
- ✔️ Processing duration calculations
- ✔️ Deadline monitoring and warnings
- ✔️ Invoice activity history
- ✔️ Payment completion recording

---

## 🔮 Future Enhancements

- 🤖 AI-powered invoice delay analysis
- 📧 Automated email and SMS notifications
- 🌐 English language
- 📎 Invoice document uploads
- 🔗 Government payment system integration
- 🚨 Automated escalation to senior officers
- 📈 Advanced payment delay analytics
- 📲 Mobile application

---

## 🚧 Limitations

- The application is a hackathon prototype.
- Demonstration records contain fictional data.
- LocalStorage mode does not synchronize data across devices.
- Recording payment completion does not transfer actual money.
- In-app deadline warnings are not background SMS or email alerts.
- Individual desk deadlines are proposed prototype limits.

---

<a id="screenshots"></a>

## 📸 Screenshots

### ☀️ Home Page (Light Mode)

![Home Page Light Mode](./assets/screenshots/home-light.jpeg)

### 🌙 Home Page (Dark Mode)

![Home Page Dark Mode](./assets/screenshots/home-dark.jpeg)

### 🔐 Login and Registration

![Login Page](./assets/screenshots/login.jpeg)

### 🏪 Vendor Dashboard

![Vendor Dashboard](./assets/screenshots/vendor.jpeg)

### 👮 Officer Dashboard

![Officer Dashboard](./assets/screenshots/officer.jpeg)

### 👑 Administrator Dashboard

![Administrator Dashboard](./assets/screenshots/admin.jpeg)

### 📱 Mobile Responsive View

<div align="center">
  <img src="./assets/screenshots/mobile.jpeg" alt="Mobile View" height="500">
</div>

---

## 🔗 Project Links

| Resource | Link |
|:--|:--|
| 🌍 **Deployed Website** | (https://bill-track-project.vercel.app/)|
| 💻 **GitHub Repository** | [4_Team_Error404](https://github.com/bhavesh-rathod-2006/4_Team_Error404) |
| 🎥 **Demo Video** | _Add Your Explanatory Demo Video Link_ |
| 🔖 **Final Commit ID** | _Add Your Final GitHub Commit ID_ |

---

## 🏆 Team Details

| | |
|:--|:--|
| 👥 **Team Name** | Error404 |
| 🚩 **Hackathon** | HackManthan 2026 |
| 🏛️ **Organized By** | CodingGita |
| 📁 **Project Name** | Billtrack |
| 📅 **Date** | 4 December 2026 |

---

<a id="contributors"></a>

## 🤝 Connect with Contributors

<div align="center">

<table>
<tr>
<td align="center">
<a href="https://github.com/bhavesh-rathod-2006"><img src="https://github.com/bhavesh-rathod-2006.png" width="100" alt="Bhavesh Rathod"></a><br>
<b>Bhavesh Rathod</b><br><br>
<a href="https://github.com/bhavesh-rathod-2006"><img src="https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white" alt="GitHub"></a><br>
<a href="https://www.linkedin.com/in/bhavesh-cg/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white" alt="LinkedIn"></a>
</td>
<td align="center">
<a href="https://github.com/Praveen-kumar-cg"><img src="https://github.com/Praveen-kumar-cg.png" width="100" alt="Praveen Kumar"></a><br>
<b>Praveen Kumar</b><br><br>
<a href="https://github.com/Praveen-kumar-cg"><img src="https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white" alt="GitHub"></a><br>
<a href="https://www.linkedin.com/in/praveen-kumar-0670b5417/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white" alt="LinkedIn"></a>
</td>
<td align="center">
<a href="https://github.com/kaustav-mondal-cg"><img src="https://github.com/kaustav-mondal-cg.png" width="100" alt="Kaustav Mondal"></a><br>
<b>Kaustav Mondal</b><br><br>
<a href="https://github.com/kaustav-mondal-cg"><img src="https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white" alt="GitHub"></a><br>
<a href="https://www.linkedin.com/in/kaustav-mondal-3b3518418/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white" alt="LinkedIn"></a>
</td>
<td align="center">
<a href="https://github.com/PraveenPrajapati03"><img src="https://github.com/PraveenPrajapati03.png" width="100" alt="Praveen Prajapati"></a><br>
<b>Praveen Prajapati</b><br><br>
<a href="https://github.com/PraveenPrajapati03"><img src="https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white" alt="GitHub"></a><br>
<a href="https://www.linkedin.com/in/praveen-prajapati-62b128427/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white" alt="LinkedIn"></a>
</td>
</tr>
</table>

---

### 🧾 Billtrack: Bridging the gap between invoices and timely payments.

Made with ❤️ and dedication at **HackManthan 2026**

⭐ **If you like this project, give it a star!** ⭐

</div>
