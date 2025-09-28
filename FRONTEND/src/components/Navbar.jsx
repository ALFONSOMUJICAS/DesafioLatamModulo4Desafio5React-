import { Link } from 'react-router-dom'
import React from 'react'

const Navbar = () => {
  return (
    <nav className="nav">
      <div className="brand">Pizzería Mamma Mia!</div>
      <div className="actions" style={{display:'flex',gap:12}}>
        <Link className="btn" to="/">🍕 Home</Link>
        <Link className="btn" to="/profile">🔓 Profile</Link>
        <Link className="btn" to="/login">🔐 Login</Link>
        <Link className="btn" to="/register">🔐 Register</Link>
        <Link className="badge" to="/cart">🛒 Total: $25.000</Link>
      </div>
    </nav>
  )
}
export default Navbar
