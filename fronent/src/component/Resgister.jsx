import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Resgister = () => {
       const navigate = useNavigate()

  const [show,setshow]=useState('')

  const [form,setFrom] = useState(
    {name:"",
    email:"",
    number:"",
    password:""}
  )

  const handlechange = (e)=>{
    const {name,value} = e.target
    setFrom({
      ...form,[name]:value
    })
  }

  const hanldesubmit = async(e)=>{
    e.preventDefault()
    try {
      const res = await axios.post("http://localhost:5000/api/loginform/registeradd",{
        name:form.name,
        email:form.email,
        number:form.number,
        password:form.password
      })
      console.log(res);

      setshow(res.data.msg)

      if (res.data.msg === "Successfully Registed") {
        navigate('/login')
      }
  
    } catch (error) {
      console.log(`Error da`,error);
      
    }
  }
  return (
    <>
    <div>
      <form onSubmit={hanldesubmit}>
        <input type="text" placeholder="name" name="name"  onChange={handlechange}/>
        <input type="text" placeholder="email" name="email" onChange={handlechange}/>
        <input type="text" placeholder="number" name="number" onChange={handlechange}/>
        <input type="password" name="password" placeholder="password" onChange={handlechange}/>
        <input type="submit" value='Register' />
      </form>
    </div>

    <button onClick={()=>navigate("/login")}>login</button>

{show}



    </>
  )
}


export default Resgister