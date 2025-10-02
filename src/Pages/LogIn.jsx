import { useState } from "react"
import { useLocation, useNavigate } from "react-router"
import { loginUser } from "../apis"

export default function LogIn(){
    const [loginFormData, setLoginFormData] = useState({email:"", password:""})

    const [status, setStatus] = useState("idle")
    const [error, setError] = useState(null)

    const location = useLocation()
    const succesfulRedirect = useNavigate()

    function handleSubmit(e){
        e.preventDefault()
        setStatus("submitting")
        setError(null)
        let from = location.state?.from?.pathname || "/"

        async function logCreds(){
            try{
                const creds = await loginUser(loginFormData)
                localStorage.setItem("loggedin", true)
                succesfulRedirect(from, {replace: true})
            }
            catch(err){setError(err)}
            finally{setStatus("idle")}     
        }
        logCreds()
    }

    function handleChange(e){
        const {name, value} = e.target
        setLoginFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    if(localStorage.getItem("loggedin") ){
        return(
            <main className="login-container">
                <button className="log-out" onClick={() => {
                    localStorage.removeItem("loggedin")
                    succesfulRedirect('/', {replace: true})
                    }}>
                    Log Out
                </button>
            </main>
        )
    }
    return (
        <main className="login-container">
            {
                location.state?.message &&
                <h3 style={{color: "red"}}>{location.state.message}</h3>
            }
            <h1>Sign in to your Account</h1>
            {error && <h3 style={{color: "red"}}>{error.message}</h3>}
            <form onSubmit={handleSubmit} className="login-form">
                <input 
                    name="email"
                    onChange={handleChange}
                    type="email" 
                    placeholder="Email Address"
                    value={loginFormData.email}
                />
                <input 
                    name="password"
                    onChange={handleChange}
                    type="password" 
                    placeholder="Password"
                    value={loginFormData.password}
                />
                <button disabled={status === "submitting" ? true : false} >Log In</button>
            </form>
        </main>
    )
}