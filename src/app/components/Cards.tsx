'use client'
import "./Cards.css";
import { cafeteria } from "../components/data/Produtos";
import { useAlerts } from "../hooks/useAlerts";
import HeartLike from "./data/HeartLike";

export default function Cards() {
  const {confirmAlert, doubleAlert} = useAlerts();

  return (
    <section className="cards-section">
      <h1 className="cards-title">Cafeteria</h1>
      <main className="cards-container">
        {cafeteria.map((product, index) => (
          <div key={index} className="card">
            <div className="card-image-wrapper">
              <img
                className="card-image"
                src={product.image}
                alt={product.title}
              />
            </div>

            <div className="card-content">
              <div className="texto-btn">
                <h3 className="card-title">{product.title}</h3>
                <HeartLike initialCount={product.like} />
              </div>

              <p className="card-description">{product.description}</p>
            </div>

            <button
              className="card-button" onClick={() => doubleAlert()}>
              Comprar: {product.price}
            </button>
          </div>
        ))}
      </main>
    </section>
  );
}
