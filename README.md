# 🎭 Meemos

### An AI-Powered Creative Networking & Collaboration Platform

![React Native](https://img.shields.io/badge/React%20Native-Mobile-61DAFB?logo=react)
![Expo](https://img.shields.io/badge/Expo-Cross%20Platform-000020?logo=expo)
![TypeScript](https://img.shields.io/badge/TypeScript-Language-3178C6?logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?logo=nodedotjs)
![Express](https://img.shields.io/badge/Express.js-API-black?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb)
![Gemini](https://img.shields.io/badge/Gemini-AI-886FBF?logo=googlegemini)
![Vercel](https://img.shields.io/badge/Web-Vercel-black?logo=vercel)
![Render](https://img.shields.io/badge/Backend-Render-46E3B7?logo=render)

> Where creativity meets opportunity.

Meemos is a cross-platform creative networking and collaboration application designed to connect actors, filmmakers, theatre artists, writers, directors, cinematographers and other creative professionals.

The platform brings artist discovery, professional portfolios, creative collaborations and opportunity exploration into a unified digital ecosystem.

Built using React Native, Expo and a Node.js backend, Meemos explores how mobile technology and artificial intelligence can make creative opportunities more accessible.

## 🌐 Live Deployment

| Service              | Link                                                         |
| -------------------- | ------------------------------------------------------------ |
| Live Web Application | [Launch Meemos](https://meemos-web.vercel.app/)              |
| Backend Server       | [Render Backend](https://meemos.onrender.com)                |
| Source Code          | [GitHub Repository](https://github.com/Simran-210803/Meemos) |
| Mobile Platform      | React Native and Expo                                        |

## 📖 Project Overview

Creative professionals often struggle to discover relevant opportunities, connect with collaborators and showcase their work beyond their existing professional networks.

Information about auditions, casting calls, workshops, competitions and creative projects is frequently scattered across multiple platforms.

Meemos aims to address this fragmentation by creating a dedicated digital space for the performing arts, filmmaking and creative industries.

The platform combines professional networking with intelligent opportunity discovery to help creative individuals build connections and explore career opportunities.

## 🎯 Problem Statement

The creative industry presents several challenges for emerging and established artists:

- Limited access to relevant auditions and casting calls.
- Difficulty discovering suitable collaborators.
- Fragmented information across social media and websites.
- Lack of centralised creative portfolios.
- Limited visibility for emerging artists.
- Difficulty finding opportunities based on skills, interests and location.

Meemos is designed to explore solutions to these challenges through a dedicated creative networking platform.

## 🎯 Project Objectives

- Build a unified platform for creative professionals.
- Enable artists to showcase their skills and portfolios.
- Simplify professional networking and collaboration.
- Improve access to creative opportunities.
- Integrate AI-assisted discovery and search.
- Deliver a consistent cross-platform user experience.
- Support both web and mobile application development.

## 👥 Target Audience

Meemos is designed for creative professionals, including:

- Actors and performers.
- Theatre artists.
- Film directors.
- Screenwriters and playwrights.
- Cinematographers.
- Video editors.
- Independent filmmakers.
- Production teams.
- Casting professionals.
- Creative technicians.
- Students and aspiring artists.

## ✨ Core Platform Features

### 1. Artist Profiles and Digital Portfolios

Meemos provides a dedicated space for creative professionals to establish their digital presence.

The profile experience is designed around:

- Professional information.
- Artist biographies.
- Skills and areas of expertise.
- Creative experience.
- Portfolio presentation.
- Project contributions.

### 2. Artist Discovery

Users can explore creative professionals based on relevant interests, roles and skills.

The discovery experience aims to make professional networking more meaningful by connecting individuals with complementary creative capabilities.

### 3. Creative Collaboration

Meemos is designed to support collaboration across different creative disciplines.

Potential use cases include:

- Directors discovering actors.
- Filmmakers finding cinematographers.
- Writers connecting with production teams.
- Theatre groups discovering performers.
- Independent artists finding project collaborators.

### 4. Opportunity Discovery

The opportunity exploration module focuses on creative and professional opportunities, including:

- Acting auditions.
- Casting calls.
- Theatre productions.
- Film festivals.
- Creative competitions.
- Workshops.
- Training programmes.
- Collaborative projects.

The platform is designed to organise relevant opportunity information such as deadlines, eligibility, location and application details when available.

### 5. AI-Assisted Search

Meemos incorporates an AI-assisted approach to interpreting natural-language opportunity searches.

Instead of relying exclusively on traditional keyword filters, users can describe the type of opportunity they are looking for.

Example queries:

- Find free acting auditions for beginners.
- Discover theatre workshops near my city.
- Find filmmaking opportunities for students.
- Show upcoming creative competitions.
- Discover independent film collaborations.

Search results depend on the available opportunity records and configured discovery sources.

### 6. Opportunity Publishing Architecture

Meemos explores three complementary sources of creative opportunities:

**Admin-published opportunities**

Listings curated and managed through administrative workflows.

**Community-published opportunities**

Creative opportunities submitted by relevant community members.

**AI-assisted discovery**

Intelligent discovery and interpretation of relevant opportunity information.

These sources form the intended architecture for expanding the platform's opportunity ecosystem.

### 7. Authentication and User Management

- User registration.
- Login functionality.
- JWT-based authentication.
- Backend-managed user accounts.
- Protected application workflows.

### 8. Cross-Platform Experience

Meemos uses React Native and Expo to support a shared application architecture across platforms.

- Web application through Expo web.
- Android development through Expo.
- iOS-compatible development architecture.
- Reusable interface components.
- Platform-aware layouts.
- Shared backend integration.

The web application is publicly deployed. Native application distribution is a separate process.

## 🛠️ Technology Stack

| Layer                    | Technology                |
| ------------------------ | ------------------------- |
| Frontend                 | React Native              |
| Cross-Platform Framework | Expo                      |
| Navigation               | Expo Router               |
| Programming Language     | TypeScript, JavaScript    |
| Backend                  | Node.js, Express.js       |
| Database                 | MongoDB Atlas             |
| Artificial Intelligence  | Google Gemini integration |
| Authentication           | JWT                       |
| API Communication        | REST APIs                 |
| Web Deployment           | Vercel                    |
| Backend Deployment       | Render                    |
| Version Control          | Git, GitHub               |

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[Creative Professionals] --> B[Meemos Application]
    B --> C[Expo Web]
    B --> D[Mobile Application]
    C --> E[Shared REST API]
    D --> E
    E --> F[Node.js and Express Backend]
    F --> G[Authentication]
    F --> H[Artist and Opportunity Services]
    F --> I[AI-Assisted Discovery]
    G --> J[MongoDB Atlas]
    H --> J
    I --> K[Gemini AI Service]
    I --> H
```

## 📁 Project Structure

```text
Meemos/
├── app/
│   └── Application routes and screens
├── assets/
│   └── Images and visual resources
├── components/
│   └── Reusable UI components
├── lib/
│   └── API integration and utilities
├── public/
│   └── Public web assets
├── server/
│   └── Backend application
├── app.json
├── package.json
└── README.md
```

## 🔄 Application Workflow

1. Users access Meemos through the web or a compatible mobile development environment.
2. Users register or authenticate using existing credentials.
3. The application communicates with the backend through REST APIs.
4. Users explore creative profiles and available opportunities.
5. AI-assisted search interprets natural-language requests.
6. Relevant information is retrieved from available platform records and configured services.
7. Users discover potential opportunities and creative connections.

## 💡 Example Use Cases

### Aspiring Actor

An aspiring actor can explore available casting calls and auditions that match their interests and experience.

### Independent Filmmaker

A filmmaker can discover professionals with complementary creative skills for potential collaborations.

### Theatre Artist

A theatre artist can explore workshops, productions and other relevant performing arts opportunities.

### Creative Student

A student can discover competitions, training programmes and opportunities to develop professional experience.

## 🌟 Unique Selling Proposition

Meemos combines three complementary concepts within a single platform:

### Creative Networking

A dedicated professional environment focused specifically on artists and creative professionals.

### Intelligent Opportunity Discovery

AI-assisted search designed to make relevant creative opportunities easier to discover.

### Cross-Platform Accessibility

A shared React Native and Expo architecture that supports both web and mobile development.

## ⚙️ Local Installation

### Prerequisites

- Node.js and npm
- Git
- MongoDB Atlas account
- Gemini API credentials for AI functionality
- Compatible Expo Go or development build for mobile testing

### Step 1: Clone the Repository

```bash
git clone https://github.com/Simran-210803/Meemos.git
cd Meemos
```

### Step 2: Install Frontend Dependencies

```bash
npm install
```

### Step 3: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 4: Configure Backend Environment Variables

Create a `.env` file inside the backend directory.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
CORS_ORIGINS=http://localhost:8081
```

Configure `APP_URL` and other variables according to the backend's requirements.

Never commit actual credentials to GitHub.

### Step 5: Start the Backend

From the server directory, use the start or development script defined in its `package.json`.

### Step 6: Configure the Frontend

Create a `.env` file in the main Meemos directory:

```env
EXPO_PUBLIC_API_URL=http://localhost:5000
```

For testing on a physical mobile device, use a reachable backend address instead of localhost.

### Step 7: Start Expo

From the main Meemos directory:

```bash
npx expo start
```

Available development options depend on your Expo configuration:

- Press `w` to launch the web application.
- Scan the QR code using a compatible Expo Go application.
- Use a configured Android emulator for native testing.

## 📦 Production Web Build

Generate the production-ready Expo web application:

```bash
npx expo export --platform web
```

The generated web application is exported to the `dist` directory.

## ☁️ Deployment Configuration

### Frontend — Vercel

| Setting          | Configuration                  |
| ---------------- | ------------------------------ |
| Framework Preset | Other                          |
| Root Directory   | Repository root                |
| Install Command  | npm install                    |
| Build Command    | npx expo export --platform web |
| Output Directory | dist                           |

Production environment variable:

```env
EXPO_PUBLIC_API_URL=https://meemos.onrender.com
```

### Backend — Render

The Express backend is deployed independently using the server directory.

Required environment configuration includes:

- MongoDB connection string.
- JWT secret.
- Gemini API key.
- Allowed frontend origins.
- Application URL configuration.

### Database — MongoDB Atlas

MongoDB Atlas provides the cloud database infrastructure used by the backend.

The database connection is managed through server-side environment variables.

## 📸 Application Screenshots

Add screenshots of:

- Welcome screen
- Registration and login
- Home dashboard
- Artist discovery
- Creative portfolios
- Opportunity exploration
- AI-assisted search
- Mobile application interface

## 🔒 Security Considerations

- JWT-based authentication.
- Backend-managed credentials.
- Environment variable configuration.
- CORS-based frontend origin configuration.
- Separation of frontend and backend services.
- Protected application operations.

Production expansion should include comprehensive input validation, moderation, rate limiting, abuse prevention and security testing.

## ⚠️ Current Limitations

- Opportunity discovery depends on available and configured data sources.
- AI-generated interpretations may require verification.
- External opportunities may change or expire.
- Native mobile distribution requires a separate build and publishing process.
- Community growth and moderation require additional operational infrastructure.

## 🔮 Future Enhancements

### Intelligent Recommendations

Personalised opportunity recommendations based on skills, preferences, experience and creative interests.

### Resume-to-Role Matching

AI-assisted comparison of artist profiles and resumes against available creative roles.

### Voice Search

Voice-enabled discovery of artists, auditions and creative opportunities.

### Advanced Portfolio Management

Expanded support for showreels, performance clips, professional credits and multimedia portfolios.

### Real-Time Collaboration

Dedicated communication and project collaboration workflows.

### Verified Opportunities

Verification and moderation tools to improve the reliability of community-submitted listings.

### Deadline Notifications

Notifications for upcoming auditions, workshops and application deadlines.

### Expanded Discovery

Broader opportunity coverage across cities, regions and international creative communities.

### Native Application Distribution

Production Android and iOS builds with dedicated application-store distribution.

## 👩‍💻 Developer

**Simranpreet Kaur Boparai**

B.Tech Information Technology

Full-Stack Development | React Native | Mobile Application Development | Artificial Intelligence

Meemos was developed as an independent project combining creative industry interests with modern cross-platform software development and intelligent search technologies.

## 🤝 Feedback

Suggestions, feature ideas and technical feedback are welcome through GitHub Issues.

## 📌 Project Vision

Meemos aims to create a digital environment where creative professionals can discover opportunities, establish meaningful connections and collaborate beyond geographical and professional boundaries.

The long-term vision is to make creative opportunities more discoverable, accessible and inclusive through technology.

---

**Meemos — Where Creativity Meets Opportunity.**
