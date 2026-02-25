import { Routes, Route, Navigate } from "react-router-dom"
import { useContext } from "react"
import { AdminAuthContext } from "./context/AdminAuthContext"
import Header from "./components/Header"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import Users from "./pages/Users"
import Cards from "./pages/Cards"
import Transactions from "./pages/Transactions"

export default function App() {
  const {admin, logout} = useContext(AdminAuthContext)

  return (
    <>
    {!admin ? (
      <Routes>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="*" element={<Navigate to="/login"/>}/>
      </Routes>
    ) : (
      <div className="min-h-screen flex flex-col">
        <Header onLogout={logout}/>
        <div className="flex flex-1">
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Dashboard/>}/>
            <Route path="/users" element={<Users/>}/>
            <Route path="/cards" element={<Cards/>}/>
            <Route path="/transactions" element={<Transactions/>}/>
            <Route path="*" element={<Navigate to="/"/>}/>
          </Routes>

        </main>

      </div>
      </div>
    )}
    </>
  )
}