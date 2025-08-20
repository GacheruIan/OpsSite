## The Dojo – Project Collaboration App

A React single-page application for lightweight team collaboration using Firebase Authentication, Cloud Firestore, and Cloud Storage. Users can sign up with a profile thumbnail, log in, and create projects with due dates, categories, and assigned teammates.

Built with Create React App, React Router v5, and Firebase v8 SDK.

## Contents
- **User Guide**: Getting started, core workflows, tips
- **System Guide**: Architecture, modules, data model, rules, deployment
- Scripts & tooling
- Troubleshooting

## Quick Start
1) Prerequisites
   - Node.js 14–18 and npm
   - Firebase project with Authentication, Firestore, and Storage enabled
2) Install
   - `npm install`
3) Configure Firebase
   - Update `src/firebase/config.js` with your Firebase web config (or migrate to env variables, see Hardening section).
4) Run locally
   - `npm start` → `http://localhost:3000`

## User Guide

### Sign up
- Open the app and go to Sign up.
- Provide email, password, display name, and a profile thumbnail.
- Thumbnail must be an image and less than 100 KB (enforced in the UI).

### Log in / Log out
- Log in with email and password.
- On login, your `users/{uid}` document is marked `online: true`.
- On logout, it is updated to `online: false` and you are signed out.

### Create a project
- Navigate to Create Project.
- Enter name, details, due date, select a category, and assign one or more users.
- Submit to create a Firestore document in the `projects` collection.

Notes
- Categories available by default: Design, Development, Testing, Production.
- Projects store `assignedUsersList` with basic profile info so assigned users are visible even if their account data changes later.
- Dashboard and Project detail pages are scaffolded and ready for further feature work.

## System Guide

### Tech Stack
- React 17 (CRA), React Router v5
- Firebase v8 (Auth, Firestore, Storage)
- `react-select` for multi-select inputs

### Key Modules
- `src/firebase/config.js`: Initializes Firebase app and exports `projectAuth`, `projectFirestore`, `projectStorage`, and `timestamp`.
- `src/context/AuthContext.js`: Global auth state with `LOGIN`, `LOGOUT`, and `AUTH_IS_READY` events.
- Hooks
  - `useSignup()`: Creates user, uploads thumbnail to Storage (`thumbnails/{uid}/{fileName}`), updates profile, creates `users/{uid}` with `online`, `displayName`, `photoURL`.
  - `useLogin()`: Signs in and sets `users/{uid}.online = true`.
  - `useLogout()`: Sets `users/{uid}.online = false` and signs out.
  - `useFirestore(collection)`: Adds and deletes documents with pending/success/error state.
  - `useCollection(collection, query, orderBy)`: Live query with `onSnapshot` and memoized parameters.
- Pages
  - `pages/create/Create.js`: Full project creation flow.
  - `pages/login/Login.js`, `pages/signup/Signup.js`: Auth forms.
  - `pages/dashboard/Dashboard.js`, `pages/project/Project.js`: Scaffolds for listing and viewing projects.

### Component/Data Flow (high level)
1) Auth state initializes via `projectAuth.onAuthStateChanged` and is stored in `AuthContext`.
2) Auth forms call `useSignup/useLogin/useLogout`, which update Firebase and dispatch context actions.
3) Create Project uses `useCollection('users')` to load assignable users, builds a project object, and uses `useFirestore('projects')` to persist it.

### Data Model
- Collection `users/{uid}`
  - `displayName: string`
  - `photoURL: string`
  - `online: boolean`

- Collection `projects/{projectId}`
  - `name: string`
  - `details: string`
  - `dueDate: Timestamp`
  - `category: 'design' | 'development' | 'testing' | 'production'`
  - `createdBy: { id: string, displayName: string, photoURL?: string }`
  - `assignedUsersList: Array<{ id: string, displayName: string, photoURL?: string }>`
  - `comments: Array<...>` (reserved for future use)

### Firestore and Storage Rules
Current state
- Firestore (`firestore.rules`) allows read/write to anyone until `2025-08-18` (temporary, not safe for production).
- Storage (`storage.rules`) currently denies all reads and writes.

Recommended (baseline) rules for production
Paste these into your Firebase console or local rules files and deploy. Adjust to your needs.

Firestore (conceptual example)
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isSignedIn() { return request.auth != null; }
    function isOwner(userId) { return request.auth != null && request.auth.uid == userId; }

    match /users/{userId} {
      allow read: if isSignedIn();
      allow create: if isOwner(userId);
      allow update, delete: if isOwner(userId);
    }

    match /projects/{projectId} {
      allow read: if isSignedIn();
      allow create: if isSignedIn();
      allow update, delete: if isSignedIn() && (
        request.resource.data.createdBy.id == request.auth.uid ||
        (request.resource.data.assignedUsersList.where(u => u.id == request.auth.uid).size() > 0)
      );
    }
  }
}
```

Storage (conceptual example)
```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    function isSignedIn() { return request.auth != null; }
    match /thumbnails/{userId}/{fileName} {
      allow read: if isSignedIn();
      allow write: if isSignedIn() && request.auth.uid == userId;
    }
  }
}
```

Hardening and configuration tips
- Migrate secrets out of source: prefer `.env` with CRA-style vars (`REACT_APP_...`) and initialize Firebase from env.
- Consider Firestore indexes if you add compound queries.
- Validate thumbnail sizes on the server/rules (currently client-only).

### Environments and Deployment
- Local development
  - `npm start`
- Build
  - `npm run build`
- Firebase Hosting
  - Ensure `firebase-tools` installed: `npm i -g firebase-tools`
  - Login and set default project: `firebase login` → `firebase use <project-id>`
  - Deploy Hosting/Firestore/Storage:
    - `firebase deploy --only hosting`
    - `firebase deploy --only firestore`
    - `firebase deploy --only storage`
  - Hosting serves `build/` (see `firebase.json`), single-page app rewrites `/** → /index.html`.
- Firestore location is set to `eur3`; create the database in that region to match or update `firebase.json`.

## Scripts & Tooling
- `npm start`: Run dev server
- `npm run build`: Production build to `build/`
- `npm test`: CRA test runner (no custom tests yet)
- `npm run eject`: Ejects CRA (irreversible)

Dependencies (major)
- `react@17`, `react-router-dom@5.1`, `firebase@8.5`, `react-select@^5`

## Project Structure
```
src/
  components/        # Reusable UI (Avatar, Navbar, Sidebar, OnlineUsers)
  context/           # AuthContext (global state)
  firebase/          # Firebase initialization and exports
  hooks/             # Custom hooks (auth, firestore, collection)
  pages/             # Route pages (dashboard, create, project, login, signup)
  index.js, App.js   # App bootstrap and routing
```

## Troubleshooting
- Permission denied (Firestore/Storage)
  - Ensure you are signed in and rules permit the operation.
  - Deploy updated rules with `firebase deploy --only firestore` or `--only storage`.
- Thumbnails rejected
  - Must be an image and < 100 KB.
- React Router navigation
  - Uses `useHistory` (v5). If you upgrade to v6, migrate to `useNavigate`.
- Port already in use
  - Set `PORT=3001` on Windows PowerShell: `$env:PORT=3001; npm start`.

## Roadmap Ideas
- Project list and detail view (comments, status)
- Role-based permissions and admin tooling
- Activity feed and notifications
- Tests (unit/integration) and CI/CD

## License
MIT (or update to your preferred license)


