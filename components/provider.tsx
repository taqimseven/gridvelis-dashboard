"use client";
import {createContext,useContext,useEffect,useState,type ReactNode} from "react";
import {seedUsers,type User} from "@/lib/data";
type Profile={name:string;email:string;company:string;timezone:string;emailAlerts:boolean;weeklyDigest:boolean};
const defaultProfile:Profile={name:"Alex Morgan",email:"alex.morgan@example.com",company:"Gridvelis Workspace",timezone:"UTC",emailAlerts:true,weeklyDigest:false};
type Context={theme:"light"|"dark";setTheme:(v:"light"|"dark")=>void;users:User[];setUsers:(v:User[])=>void;profile:Profile;setProfile:(v:Profile)=>void;reset:()=>void};
const Ctx=createContext<Context|null>(null);
export function DashboardProvider({children}:{children:ReactNode}){const [theme,setTheme]=useState<"light"|"dark">("light"),[users,setUsers]=useState(seedUsers),[profile,setProfile]=useState(defaultProfile),[ready,setReady]=useState(false);
 useEffect(()=>{try{const data=JSON.parse(localStorage.getItem("gridvelis-v1")||"null");if(data){if(data.theme==="dark")setTheme("dark");if(Array.isArray(data.users))setUsers(data.users);if(data.profile)setProfile({...defaultProfile,...data.profile})}}catch{}setReady(true)},[]);
 useEffect(()=>{document.documentElement.classList.toggle("dark",theme==="dark");if(ready)try{localStorage.setItem("gridvelis-v1",JSON.stringify({theme,users,profile}))}catch{}},[theme,users,profile,ready]);
 return <Ctx.Provider value={{theme,setTheme,users,setUsers,profile,setProfile,reset:()=>{setUsers(seedUsers);setTheme("light");setProfile(defaultProfile)}}}>{children}</Ctx.Provider>}
export function useDashboard(){const c=useContext(Ctx);if(!c)throw new Error("Missing provider");return c}
