import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

const Login = () => {

    const navigate = useNavigate()

    const [loginform, setLoginForm] = useState({
        email: "",
        password: ""
    })

    const [tokenshow,setTokenShow]  = useState("")

    const handlechange = (e) => {
        const { name, value } = e.target
        setLoginForm({
            ...loginform,
            [name]: value
        })
    }

    const handlesubmit = async (e) => {
        e.preventDefault()
        try {
            const fetdata = await axios.post(
                "http://localhost:5000/api/loginform/login",
                loginform
            )
           
            localStorage.setItem("token",fetdata.data.token)
            
            setTokenShow(fetdata.data.msg)
            
            navigate('/dashboard')
           
        } catch (error) {
            console.log("thappu da ",error);
        }
    }

    return (
        <>
            <div>
                <form onSubmit={handlesubmit}>
                    <input type="email" onChange={handlechange} placeholder="email" name="email" />
                    <input type="password" placeholder="password" onChange={handlechange} name="password" />
                    <input type="submit" value="Login" />
                </form>
            </div>
            {tokenshow}
        </>
    )
}

export default Login