import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth, provider } from '../services/firebase';
import { signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';


const AuthContext = createContext();


export const useAuth = () => useContext(AuthContext);


export const AuthProvider = ({ children }) => {
const [user, setUser] = useState(null);


const login = async () => {
await signInWithPopup(auth, provider);
};


const logout = async () => {
await signOut(auth);
};


useEffect(() => {
const unsubscribe = onAuthStateChanged(auth, (currentUser) => setUser(currentUser));
return unsubscribe;
}, []);


return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
};