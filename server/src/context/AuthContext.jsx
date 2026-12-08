import React from 'react';
import {createContext,useContext,useState} from 'react';
const AuthContext=createContext(null);
export function AuthProvider({children}){const [couple,setCouple]=useState(()=>{try{return JSON.parse(localStorage.getItem('evergift_couple'))}catch{return null}});
const login=data=>{localStorage.setItem('evergift_token',data.token);localStorage.setItem('evergift_couple',JSON.stringify(data.couple));setCouple(data.couple)};
const logout=()=>{localStorage.removeItem('evergift_token');localStorage.removeItem('evergift_couple');setCouple(null)};
return <AuthContext.Provider value={{couple,login,logout}}>{children}</AuthContext.Provider>}
export const useAuth=()=>useContext(AuthContext);
