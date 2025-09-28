import React, { useMemo, useState } from 'react'
import { pizzaCart } from '../assets/pizzas'

const currency = (n)=> n.toLocaleString('es-CL',{style:'currency', currency:'CLP'})

const Cart = () => {
  const [cart, setCart] = useState(pizzaCart)

  const inc = (id)=> setCart(prev => prev.map(p => p.id===id ? {...p, count:p.count+1} : p))
  const dec = (id)=> setCart(prev => {
    const next = prev.map(p => p.id===id ? {...p, count:p.count-1} : p)
    return next.filter(p => p.count>0)
  })

  const total = useMemo(()=> cart.reduce((acc,p)=> acc + p.price * p.count, 0), [cart])

  return (
    <div className="container">
      <h2 className="section">Detalles del pedido:</h2>
      <div>
        {cart.map(item => (
          <div className="cart-row" key={item.id}>
            {item.img && <img src={item.img} alt={item.name} />}
            <div style={{fontSize:20, textTransform:'capitalize'}}>{item.name}</div>
            <div style={{fontWeight:700}}>{currency(item.price)}</div>
            <div className="cart-qty">
              <button className="btn btn-danger" onClick={()=>dec(item.id)}>−</button>
              <div>{item.count}</div>
              <button className="btn btn-primary" onClick={()=>inc(item.id)}>+</button>
            </div>
          </div>
        ))}
      </div>
      <div className="total">Total: {currency(total)}</div>
      <button className="btn btn-primary" style={{padding:'10px 20px', fontSize:16}}>Pagar</button>
    </div>
  )
}
export default Cart
