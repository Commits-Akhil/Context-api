"use client";
import { useState,useEffect, use } from "react";
import { useAuth } from "../context/AuthContext";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
export default function HomePage() {
  // const searchParams=useSearchParams();
  // const[email,setemail]=useState("");
  // const[password,setpassword]=useState("");
  // useEffect(()=>{
  //  // alert(searchParams.get("email"));
  //   setemail(searchParams.get("email"));
  //   setpassword(searchParams.get("password"));
  // },[]);
    // const [email, setemail] = useState("");
    // const [password, setpassword] = useState("");

    // useEffect(() => {
    //     setemail(localStorage.getItem("email"));
    //     setpassword(localStorage.getItem("password"));
    // }, []);

   const { email, password } = useAuth();
   const router=useRouter();
  return (<>
    <div className="text-center space-y-9">
      <h1 className="font-semibold text-4xl">Welcome to the profile Page</h1>
        <p>Your email: {email}</p>
        <p>Your password: {password}</p>
    <button onClick={(event)=>{router.push("/edit")}}>edit profile</button>    
    </div>

    {console.log({email})}
    </>
  );
}