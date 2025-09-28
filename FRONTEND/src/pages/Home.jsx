import React, { useState, useEffect } from "react";
import CardPizza from "../components/CardPizza";
import Header from "../components/Header";

function Home() {
  const [pizzas, setPizzas] = useState([]);

  async function getPizzas() {
    try {
      const res = await fetch("http://localhost:5000/api/pizzas");
      const data = await res.json();
      setPizzas(data);
    } catch (error) {
      console.error("Error al obtener las pizzas:", error);
    }
  }

  useEffect(() => {
    getPizzas();
  }, []);

  return (
    <div className="container">
      <Header />
      <h2 className="section">Nuestras Pizzas</h2>
      <div className="grid">
        {pizzas.map((p) => (
          <CardPizza key={p.id} {...p} />
        ))}
      </div>
    </div>
  );
}

export default Home;
