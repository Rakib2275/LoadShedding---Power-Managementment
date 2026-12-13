"use client";

import { FormEvent, useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import { getAccessToken } from "@/lib/session";
import { WorkspacePage } from "../components/workspace-page";

type User={id:string;name:string;email:string;role:string};

function ProfileForm(){
 const [user,setUser]=useState<User|null>(null);
 const [name,setName]=useState("");
 const [email,setEmail]=useState("");
 const [loading,setLoading]=useState(true);
 const [saving,setSaving]=useState(false);
 const [notice,setNotice]=useState("");
 const [error,setError]=useState("");
 useEffect(()=>{const token=getAccessToken();if(!token){setLoading(false);setError("Please log in to edit your profile.");return;}apiRequest<User>("/api/v1/auth/me",{},token).then((response)=>{setUser(response.data);setName(response.data.name);setEmail(response.data.email);}).catch((requestError)=>setError(requestError instanceof Error?requestError.message:"Unable to load profile.")).finally(()=>setLoading(false));},[]);
 async function submit(event:FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const token=getAccessToken();
  if(!token){setError("Please log in again.");return;}
  setSaving(true);setError("");setNotice("");
  try {
   const response=await apiRequest<User>("/api/v1/user/profile",{method:"PATCH",body:JSON.stringify({name:name.trim(),email:email.trim().toLowerCase()})},token);
   setNotice(response.message);
   setUser(response.data);
   setName(response.data.name);
   setEmail(response.data.email);
  } catch(requestError){
   setError(requestError instanceof Error?requestError.message:"Unable to save your profile.");
  } finally {
   setSaving(false);
  }
 }
 if(loading)return <div className="workspace-empty">Loading profile…</div>;
 if(!user)return <p className="workspace-message workspace-error" role="alert">{error||"Profile unavailable."}</p>;
 return <section className="workspace-card"><div className="workspace-card-heading"><div><span className="eyebrow">ACCOUNT DETAILS</span><h3>Edit profile</h3></div><span className="admin-role-badge">{user.role.replaceAll("_"," ")}</span></div>{notice&&<p className="form-notice" role="status">{notice}</p>}{error&&<p className="form-error" role="alert">{error}</p>}<form className="workspace-form" onSubmit={submit}><div className="workspace-form-row"><label>Full name<input value={name} minLength={4} maxLength={20} required onChange={(event)=>setName(event.target.value)} /></label><label>Email address<input type="email" value={email} required onChange={(event)=>setEmail(event.target.value)} /></label></div><button className="button button-dark" disabled={saving} type="submit">{saving?"Saving…":"Save changes"}</button></form></section>;
}

export default function ProfilePage(){return <WorkspacePage page="profile"><ProfileForm /></WorkspacePage>}
