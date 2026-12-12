# Smart Storage Cleaner AI

<p align="center">
  <img src="assets/smart-storage-cleaner.svg" alt="Smart Storage Cleaner AI — intelligent scans, thoughtful cleanup, and total control." width="100%" />
</p>


A privacy-conscious Android storage-cleaning project with a Kotlin/Jetpack Compose client, an Express backend, and a React administration dashboard.

> **Project status:** In development. Features and setup details may change as the application evolves.

## Overview

Smart Storage Cleaner brings together three components:

- **Android app (`app/`)** — native Android experience built with Kotlin and Jetpack Compose, with local persistence and background-work support.
- **Backend (`backend/`)** — Node.js and Express REST API using MongoDB for application data and service integrations.
- **Admin dashboard (`dashboard/`)** — React, TypeScript, and Vite interface for administrative views and application telemetry.

The intended design emphasizes local-first storage workflows, clear user controls, and a consistent dark visual identity.

## Architecture

The architecture diagram is authored in Mermaid and rendered to SVG using [Pele](https://github.com/obsidianmd/pele). Pele is a small, synchronous Mermaid 12.1.0 renderer with no runtime dependencies and CSS-variable theming.

<p align="center">
  <img src="assets/architecture.svg" alt="Smart Storage Cleaner architecture rendered with Pele" width="100%" />
</p>

The Mermaid source is maintained in [`assets/architecture.mmd`](assets/architecture.mmd). GitHub Actions uses Pele to regenerate the SVG whenever the source or renderer script changes.

### Regenerate locally

Install Pele and run the renderer:

```bash
npm install --no-save --package-lock=false pele
node scripts/render-architecture.mjs
```

The generated SVG uses the project's Organic Obsidian palette through Pele's CSS variables.

## Repository layout

```text
.
├── app/                    # Native Android application
│   └── src/main/
│       ├── java/           # Kotlin application source
│       └── assets/         # Application assets and ML models
├── backend/                # Express API
│   ├── middleware/         # Request middleware
│   ├── models/             # MongoDB/Mongoose models
│   ├── routes/              # API routes
│   └── tests/              # Backend tests
└── dashboard/              # React administration dashboard
    └── src/                # Dashboard source
```

Directory contents can vary by branch; inspect the relevant module for its current implementation.

## Technology

| Component | Main technologies |
| --- | --- |
| Android | Kotlin, Jetpack Compose, Room, WorkManager |
| Backend | Node.js, Express, MongoDB/Mongoose |
| Dashboard | React, TypeScript, Vite |
| AI / image analysis | Google Generative AI and TensorFlow Lite integrations |

## Getting started

The three components are developed and run independently. Install the toolchains required for the component you intend to work on.

### 1. Backend

1. Open a terminal in the backend directory.
2. Create a `.env` file using the variables required by the backend:

```ini
PORT=3000
MONGODB_URI=mongodb://localhost:27017/smart_cleaner
JWT_SECRET=replace_with_a_long_random_secret
ADMIN_SECRET_KEY=replace_with_a_secure_admin_secret
GEMINI_API_KEY=your_gemini_api_key
```

3. Install dependencies and start the server:

```bash
cd backend
npm install
npm start
```

Use the scripts declared in `backend/package.json` if they differ from these commands.

### 2. Dashboard

Create `dashboard/.env` and set the backend URL and the required dashboard configuration:

```ini
VITE_API_URL=http://localhost:3000
VITE_ADMIN_SECRET_KEY=replace_with_a_secure_admin_secret
```

Then run:

```bash
cd dashboard
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

### 3. Android app

Open the repository in Android Studio with a compatible Android SDK and Gradle setup. Configure the backend base URL using the app's current configuration mechanism, then build the debug variant:

```bash
gradle assembleDebug
```

The APK is normally produced at:

```text
app/build/outputs/apk/debug/app-debug.apk
```

The exact build requirements are determined by the Gradle wrapper and Android Gradle Plugin versions in the repository.

## Testing

Run the Android local unit-test task:

```bash
gradle :app:testDebugUnitTest
```

Where Roborazzi is configured, verify screenshot tests with:

```bash
gradle :app:verifyRoborazziDebug
```

For backend and dashboard tests, inspect each module's `package.json` and run its declared test script. Test availability depends on the current branch and installed dependencies.

## Configuration and security

- Do not commit API keys, signing secrets, database credentials, or production tokens.
- Keep real secrets in local environment files and ensure those files are excluded by Git.
- Use distinct, strong values for JWT and administrative secrets.
- Configure production services over HTTPS and restrict administrative endpoints to authorized users.
- Treat sample values in this README as placeholders; replace them before running any deployment.

## Visual identity

The interface uses an Organic Obsidian-inspired dark palette:

| Color | Hex | Intended use |
| --- | --- | --- |
| Obsidian | `#0F110E` | Primary background |
| Sage | `#B2D183` | Primary accent |
| Sprout lime | `#D6E6B0` | Secondary accent |
| Electric pink | `#FF60BA` | Premium accent |
| Forest matte | `#1E211D` | Cards and surfaces |

## Contributing

1. Create a focused branch for your change.
2. Keep changes within the relevant module when possible.
3. Add or update tests for behavior changes.
4. Never include credentials or private user data in commits.
5. Describe the change and any setup impact in your pull request.

## License

No license is specified in this README. Check the repository for a license file before redistributing or reusing the project.
