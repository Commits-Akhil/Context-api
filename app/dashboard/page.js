"use client";
import { useState,useEffect, use } from "react";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";
export default function HomePage() {

   const { email, password } = useAuth();
   const router=useRouter();
  return (<>
    <div className="text-center space-y-9 ">
      <h1 className="font-semibold text-4xl">Welcome to the profile Page</h1>
        <p className="bg-blue-400  rounded-full px-5 py-2" >Your email: {email}</p>
        <p className="bg-blue-400  rounded-full px-5 py-2">Your password: {password}</p>
    <button onClick={(event)=>{router.push("/edit")}} className="bg-zinc-600  rounded-full px-5 py-2">edit profile</button>    
    </div>

    {console.log({email})}
    </>
  );
}