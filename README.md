# SkillSwap – Peer-to-Peer Skill Exchange Platform

## About SkillSwap

SkillSwap is a peer-to-peer skill exchange platform developed for students of the **University of Ruhuna**.

University students have different skills, talents, and experiences. However, finding someone who can teach a particular skill while also being able to offer something in return can be challenging.

SkillSwap aims to solve this problem by connecting students who want to share their knowledge and learn from others.

Instead of exchanging money, students exchange skills. One student teaches something they know while learning something new from another student.

**Our concept is simple: Exchange Skills, Not Money.**

## Live Website

Explore the SkillSwap platform:

[https://skillswap-ruhuna.web.app/](https://skillswap-ruhuna.web.app/)

## Features

- **Google Authentication** – Sign in securely using a Google account.
- **Explore Skills** – Discover skills offered by other university students.
- **Search and Filter** – Find relevant skill exchanges using keywords, categories, skill levels, and availability.
- **Create Skill Posts** – Publish the skills you can teach and the skills you want to learn.
- **Skill Categories** – Browse and organize skill exchanges by category.
- **Exchange Requests** – Generate pre-filled email requests to contact other students about skill exchanges.
- **Real-Time Updates** – Synchronize skill posts using Cloud Firestore.
- **Post Management** – View and delete your own skill posts.
- **Responsive Design** – Access the platform across desktop, tablet, and mobile devices.

## Technology Stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript (ES6+) | Interactive functionality and application logic |
| Firebase Authentication | Google sign-in |
| Cloud Firestore | Database and real-time data synchronization |
| Firebase Hosting | Hosting the web application |

## Website Pages

| Page | Description |
| --- | --- |
| **Home** | Introduces SkillSwap and highlights featured exchanges and skill categories. |
| **Explore** | Allows students to browse, search, filter, and request skill exchanges. |
| **How It Works** | Explains the skill exchange process. |
| **About Us** | Provides information about the project and its objectives. |
| **Contact** | Provides contact and feedback information. |

## Project Structure

```text
SkillSwap-Website/
│
├── index.html
├── explore.html
├── how-it-works.html
├── about.html
├── contact.html
│
├── css/
│   ├── styles.css
│   ├── home.css
│   ├── explore.css
│   ├── how-it-works.css
│   ├── about.css
│   └── contact.css
│
├── js/
│   ├── auth.js
│   ├── firebase-config.js
│   ├── home.js
│   ├── explore.js
│   ├── skills-ui.js
│   ├── navbar.js
│   └── reveal.js
│
├── images/
│   └── icons/
│
├── firebase.json
├── firestore.rules
└── README.md
```

## Project Objectives

- Encourage collaborative learning among university students.
- Create opportunities for students to teach and learn from one another.
- Make knowledge sharing accessible without monetary transactions.
- Help students discover new skills and develop existing ones.
- Build a stronger learning and knowledge-sharing community within the university.

## Project Information

| Detail | Description |
| --- | --- |
| Project Name | SkillSwap |
| Project Type | Web-Based Application |
| Target Audience | University of Ruhuna Students |
| Platform | Web |
| Exchange Model | Peer-to-Peer Skill Exchange |
| Database | Cloud Firestore |
| Hosting | Firebase Hosting |

## Contributors

SkillSwap was developed collaboratively by a team of five students from the **University of Ruhuna** as part of a university group project.

| Contributor | Contributions |
| --- | --- |
| **Dulaksha** | Developed the initial shared page structure, reusable navigation bar and footer, global stylesheet (`styles.css`), backend integration and JavaScript functionality, and the Home page. |
| **Janith** | Developed the Explore Skills page. |
| **Nimna** | Developed the How It Works page. |
| **Pemith** | Developed the About Us page. |
| **Ashen** | Developed the Contact page. |

---

**SkillSwap – Exchange Skills, Not Money.**
