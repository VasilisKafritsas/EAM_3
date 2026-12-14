<a id="readme-top"></a>

<h1 align="center">Νταντάδες της Γειτονιάς | Platform Redesign</h1>

<p align="center">
  A UX/UI redesign and front-end implementation of the Greek government’s “Νταντάδες της Γειτονιάς” platform, developed as part of the 2024–2025 Human-Computer Interaction course at NKUA.
  <br />
  <a href="https://github.com/VasilisKafritsas/ntantades-platform-redesign"><strong>Explore the code »</strong></a>
  <br />
  <br />
  <a href="https://ntantades.gov.gr/">Original Government Website</a>
</p>

<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#screenshots">Screenshots</a></li>
        <li><a href="#design-process">Design Process</a></li>
        <li><a href="#key-takeaways">Key Takeaways</a></li>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li><a href="#application-overview">Application Overview</a></li>
    <li><a href="#project-structure">Project Structure</a></li>
    <li><a href="#getting-started">Getting Started</a></li>
    <li><a href="#implementation-scope">Implementation Scope</a></li>
    <li><a href="#authors">Authors</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#license">License</a></li>
  </ol>
</details>

<!-- ABOUT THE PROJECT -->
## About The Project

The **Νταντάδες της Γειτονιάς Platform Redesign** is a university group project developed for the 2024–2025 *Human-Computer Interaction (Επικοινωνία Ανθρώπου-Μηχανής)* course at the National and Kapodistrian University of Athens (NKUA).

The project focuses on redesigning the Greek government platform [Νταντάδες της Γειτονιάς](https://ntantades.gov.gr/), a service connecting parents and guardians with childcare professionals.

The objective was to improve the original platform's usability, navigation, and overall user experience by identifying usability issues and designing a more accessible, user-oriented interface.

<!-- SCREENSHOTS -->
## Screenshots

The following screenshots showcase the redesigned platform's main interfaces for parents/guardians and childcare professionals.

<table>
  <tr>
    <td width="50%">
      <img src="screenshots/landing-page.png" alt="Landing Page" width="100%">
      <p align="center"><strong>Landing Page</strong></p>
    </td>
    <td width="50%">
      <img src="screenshots/professional-search.png" alt="Professional Search" width="100%">
      <p align="center"><strong>Professional Search</strong></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="screenshots/user-profile.png" alt="User Profile" width="100%">
      <p align="center"><strong>User Profile</strong></p>
    </td>
    <td width="50%">
      <img src="screenshots/messages.png" alt="Messages" width="100%">
      <p align="center"><strong>Messages</strong></p>
    </td>
  </tr>
</table>

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Design Process

The project consisted of three main stages:

**1. Heuristic Evaluation and User Analysis**

- Evaluated the original platform using Nielsen's usability heuristics.
- Identified usability issues, assessed their severity, and proposed improvements.
- Identified the main user groups: parents/guardians and childcare professionals.
- Developed user personas and performed hierarchical task analysis.

**2. UX/UI Design and Prototyping**

- Created redesigned interface mockups and interactive prototypes using Figma.
- Improved navigation, information organization, and user workflows.
- Designed dedicated interfaces for parents/guardians and childcare professionals.

**3. Front-End Development**

- Implemented the redesigned interface as a multi-page web application using React and JavaScript.
- Used Material UI for interface components and styling.
- Integrated Firebase Authentication for user login and logout.
- Used React Router for navigation between application pages.

### Key Takeaways

- **Usability Evaluation:** Applied Nielsen's heuristics to identify and assess interface usability problems.
- **User-Centered Design:** Developed personas and analyzed user requirements and workflows.
- **Prototyping:** Translated usability findings into interface designs using Figma.
- **Front-End Development:** Built a multi-page application using React, reusable components, and React Router.
- **UI Implementation:** Used Material UI and CSS to create consistent interface elements.
- **Firebase Integration:** Integrated authentication functionality for user login and logout.

### Built With

- ![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
- ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
- ![Material UI](https://img.shields.io/badge/Material--UI-007FFF?style=for-the-badge&logo=mui&logoColor=white)
- ![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
- ![Figma](https://img.shields.io/badge/Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white)
- ![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- APPLICATION OVERVIEW -->
## Application Overview

The application provides dedicated interfaces for the two main user groups, covering the different stages of registration, professional search, and childcare collaboration.

### Parent / Guardian Pages

- Landing Page
- Registration and Login
- Guardian Profile
- Guardian Instructions
- Guardian Specifications
- Guardian FAQ
- Professional Search
- Search Results
- Professional Profile Preview

### Childcare Professional Pages

- Registration and Login
- Professional Profile
- Professional Instructions
- Professional Specifications
- Professional FAQ
- Basic and Additional Information Forms
- Terms Acceptance
- Professional Advertisement

### Shared Pages and Features

- Announcements
- Contact
- Conversations and Open Chat
- Contracts and Contract Signatures
- Payments and Open Payments
- Reviews

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- PROJECT STRUCTURE -->
## Project Structure

The project follows a component-based React architecture, with separate directories for UI components, utilities, configuration, and Firebase services.

```text
ntantades-platform-redesign/
├── public/                  # Static assets and HTML template
├── src/
│   ├── component/           # Page components, styles, and images
│   ├── config/              # Firebase configuration
│   ├── Utils/               # Utility functions and shared objects
│   ├── App.js               # Main application and routing
│   ├── App.css
│   └── index.js             # Application entry point
├── functions/               # Firebase Cloud Functions
├── dataconnect/             # Firebase Data Connect configuration and schema
├── dataconnect-generated/   # Generated Data Connect connector
├── firebase-hosting/        # Firebase Hosting files
├── .github/                 # GitHub Actions workflows
├── firebase.json            # Firebase Hosting configuration
├── firestore.rules          # Firestore security rules
├── package.json             # Dependencies and scripts
└── README.md
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- GETTING STARTED -->
## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/VasilisKafritsas/ntantades-platform-redesign.git
   ```

2. Navigate to the project directory:

   ```bash
   cd ntantades-platform-redesign
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm start
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

**Note:** Firebase configuration is located in `src/config/firebase.js`.

<!-- TEST ACCOUNTS -->
### Test Accounts

The following demo accounts are provided for testing the application's login functionality. These credentials belong to fictitious accounts and are intended exclusively for demonstration and testing purposes.

| Email | Password |
|---|---|
| mariapap@gmail.com | `mariapap1` |
| katerina_arg@yahoo.gr | `katarg10` |
| korstath@yahoo.gr | `korina02` |

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- IMPLEMENTATION SCOPE -->
## Implementation Scope

The project primarily focuses on the **UX/UI design and front-end implementation** of the redesigned platform.

The application includes the main page layouts, navigation, forms, and interface components for parents/guardians and childcare professionals.

The implemented functionality includes:

- User login and logout through Firebase Authentication.
- Navigation between pages using React Router.
- Interactive interface elements across various sections.

Other workflows, such as professional search, registration management, messaging, contracts, payments, and reviews, are represented through their respective front-end interfaces but are not fully connected to backend functionality.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- AUTHORS -->
## Authors

Developed as a group project by students of the Department of Informatics and Telecommunications, National and Kapodistrian University of Athens (NKUA).

- **Βασίλης Καφρίτσας**
- **Έλλη Κόκκαλη**
- **Μυρτώ Τσάκωνα**

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ACKNOWLEDGMENTS -->
## Acknowledgments

- Human-Computer Interaction course, Department of Informatics and Telecommunications, NKUA, 2024–2025.
- [Νταντάδες της Γειτονιάς](https://ntantades.gov.gr/) — Original government platform used as the basis for the redesign.
- [sample-firebase](https://github.com/kostantinostheo/sample-firebase) — Repository used as a starting point for the Firebase implementation.
- [Best-README-Template](https://github.com/othneildrew/Best-README-Template) — Inspiration for the README structure.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- CONTACT -->
## Contact

**Vasilis Kafritsas**

- GitHub: [@VasilisKafritsas](https://github.com/VasilisKafritsas)
- Email: [vasiliskafri@gmail.com](mailto:vasiliskafri@gmail.com)

Project Link: [ntantades-platform-redesign](https://github.com/VasilisKafritsas/ntantades-platform-redesign)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- LICENSE -->
## License

This project was developed for academic purposes as part of a university group assignment.

No open-source license has currently been specified.

<p align="right">(<a href="#readme-top">back to top</a>)</p>
