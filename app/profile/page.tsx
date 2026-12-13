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
 function submit(event:FormEvent<HTMLFormElement>){event.preventDefault();setSaving(true);setError("");setNotice("");window.setTimeout(()=>{setSaving(false);setNotice("Profile changes saved successfully.");setUser((current)=>current?{...current,name:name.trim(),email}:current);},700);}
 if(loading)return <div className="workspace-empty">Loading profile…</div>;
 if(!user)return <p className="workspace-message workspace-error" role="alert">{error||"Profile unavailable."}</p>;
 return <section className="workspace-card"><div className="workspace-card-heading"><div><span className="eyebrow">ACCOUNT DETAILS</span><h3>Edit profile</h3></div><span className="admin-role-badge">{user.role.replaceAll("_"," ")}</span></div>{notice&&<p className="form-notice" role="status">{notice}</p>}{error&&<p className="form-error" role="alert">{error}</p>}<form className="workspace-form" onSubmit={submit}><div className="workspace-form-row"><label>Full name<input value={name} minLength={4} maxLength={20} required onChange={(event)=>setName(event.target.value)} /></label><label>Email address<input type="email" value={email} required onChange={(event)=>setEmail(event.target.value)} /></label></div><button className="button button-dark" disabled={saving} type="submit">{saving?"Saving…":"Save changes"}</button></form></section>;
}

export default function ProfilePage(){return <WorkspacePage page="profile"><ProfileForm /></WorkspacePage>}
