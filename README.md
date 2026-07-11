# Squflix

Squflix is a Netflix clone. 

Actually, it started out as a standard clone project, but I got tired of the flat dark grid layout that every web clone uses and decided to rebuild the entire UI. The design is inspired by iOS liquid apps and glassmorphism—it places the app inside a centered viewport container with rounded corners and adds a vertical glassmorphic sidebar on the left (complete with custom vector SVGs) instead of the standard top navigation bar.

I also wanted to make sure anyone could clone the repository and run it instantly without having to go through the hassle of setting up a Firebase project first. So if the API config keys in `firebase.prod.js` are left blank, the app automatically switches to a mock client under the hood. It manages user logins using `localStorage` and pulls film and series rows from a static fallback file (`localData.js`), meaning you can log in with any dummy email/password and it works right out of the box.

---

### How to run it locally

1. **Clone and install**:
   ```bash
   git clone https://github.com/editsquex/squflix.git
   cd squflix
   npm install --legacy-peer-deps
   ```

2. **Start the server**:
   Since the original project uses an older version of `react-scripts`, modern Node.js versions (v17+) will throw an OpenSSL hashing error. You need to enable the legacy provider flag when launching:

   * **Windows (PowerShell)**:
     ```powershell
     $env:NODE_OPTIONS="--openssl-legacy-provider"
     npm start
     ```
   * **macOS / Linux**:
     ```bash
     NODE_OPTIONS=--openssl-legacy-provider npm start
     ```

Open `http://localhost:3000` in your browser. Feel free to use a fake email/password to log in (like `user@test.com` and `123456`).

---