# JobTrack Pro

React + Vite job application tracker.

## Project structure
The project includes the requested folders and file names. `VerifyEmail.jsx` is intentionally omitted because the requirement is to remove email verification and OTP. The current functional application is in `src/App.jsx`; the listed component modules are prepared for the next step of extracting the implementation into reusable files.

## Run
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Current features
- Login and registration demo screens (no OTP/email verification)
- Dashboard greeting: "Good morning" without displaying the email address
- Colorful navy, blue, purple, green and orange UI
- Application CRUD, search and status filtering
- Analytics and LocalStorage persistence

## Note
Authentication is demo-only and data is stored in browser LocalStorage. Production authentication and cloud database synchronization require a backend.
