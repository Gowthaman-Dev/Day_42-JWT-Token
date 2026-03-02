import { Route, Routes } from "react-router-dom"
import Login from "../component/Login"
import Resgister from "../component/Resgister"
import Dashboard from "../component/Dashboard"

const AppRoutes = () => {
  return (
    <>
    <Routes>
        <Route path="/" element={<Resgister/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
    </Routes>
    </>
  )
}

export default AppRoutes