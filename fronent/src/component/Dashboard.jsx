import axios from 'axios'
import { useState } from 'react'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
  const navigate = useNavigate()

  const [userdata, setUserData] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      navigate("/login")
      return
    }


    const fetchdata = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/loginform/dashboard', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

        setUserData(res.data)

      } catch (error) {
        console.log(error);
        navigate("/login")
      }
    }
    fetchdata()
  }, [])

console.log(userdata);

  return (
    <>
      <div>Dashboard</div>

      {userdata && <div>
        {userdata.msg},
        {userdata.userdetails.name}
      </div> }
    </>
  )
}

export default Dashboard