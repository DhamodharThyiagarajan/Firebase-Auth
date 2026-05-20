
# Firebase Authentication in React + Node.js

An implementation of **Firebase Authentication** using React (frontend) and Node.js/Express (backend).  
This project demonstrates how to integrate Firebase Auth for user sign‑in/sign‑up and secure backend communication.

---

## 🚀 Features
- Email/Password authentication
- Google Sign‑In with Firebase
- JWT token issuance and verification
- Secure `.env` secret management
- Protected routes with middleware

---

## 📦 Installation
Clone the repo and install dependencies:

```bash
git clone https://github.com/DhamodharThiyagarajan/Firebase-Auth.git
cd Firebase-Auth
npm install
```

## ⚙️ Setup

js:
```
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
```


## 🖥️ Frontend Example (React)
jsx
```
import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import axios from "axios";

const auth = getAuth();

const handleLogin = async () => {
  const provider = new GoogleAuthProvider();
  const result = await signInWithPopup(auth, provider);

  const tokenId = await result.user.getIdToken();

  const res = await axios.post("http://localhost:5000/auth/firebase", {
    tokenId,
  });

  console.log("User from backend:", res.data);
};
```


## 🖥️ Context Provider Example
jsx
```
import { createContext, useContext, useEffect, useState } from "react";
import {
  GoogleAuthProvider,
  FacebookAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";
import { auth } from "../../config/firebaseConfig";

const UserAuthContext = createContext();

export function UserAuthContextProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const googleSignIn = () => {
    const provider = new GoogleAuthProvider();
    return signInWithPopup(auth, provider);
  };

  const facebookSignIn = () => {
    const provider = new FacebookAuthProvider();
    return signInWithPopup(auth, provider);
  };

  const logOut = () => signOut(auth);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return (
    <UserAuthContext.Provider
      value={{ user, loading, googleSignIn, facebookSignIn, logOut }}
    >
      {children}
    </UserAuthContext.Provider>
  );
}

export function useUserAuth() {
  return useContext(UserAuthContext);
}
```

## 📖 Example Flow
- User clicks Google or Facebook login button.
- Firebase returns user credentials.
- Context updates user state and persists session.
- Components can access user via useUserAuth().
- Logout clears session and resets state.








