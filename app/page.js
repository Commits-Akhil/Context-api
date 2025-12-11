"use client";
import { useState} from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "./context/AuthContext";
export default function loginPage() {
    const [email, setemail] = useState("");
    const [password, setpassword] = useState("");
    const router = useRouter();
    const { login } = useAuth();
    return (
        <>
        <div>
        <h1 className="text-4xl font-semibold text-center">login Page</h1>

        </div>
        <form className="flex flex-col gap-9 text-center items-center mt-10 ">
            <input type="email" placeholder="Email" required onChange={(event)=>{setemail(event.target.value)}} />
            <input type="password" placeholder="Password" required onChange={(event)=>{setpassword(event.target.value)}}/>

              <button type="submit" onClick={(event) => {
                //console.log(email, password)
               //localStorage.setItem("email", email);
                //localStorage.setItem("password", password);

                event.preventDefault();
                login(email, password);
                router.push("/dashboard");
                // router.push(`/home?email=${email}&password=${password}`);
                
            }}>Login</button>

        </form>

</>
    )};