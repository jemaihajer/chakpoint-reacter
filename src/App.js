import React, { useState } from "react";
import Navbar from "./Navbar";

const initialCards = [
  {
    id: 1,
    title: "Pontallon",
    price: 25,
    img: "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg",
    desc: "Un pantalon confortable et stylé.",
  },
  {
    id: 2,
    title: "Chaussures",
    price: 40,
    img: "https://images.pexels.com/photos/19090/pexels-photo.jpg",
    desc: "Chaussures élégantes pour tous les jours.",
  },
  {
    id: 3,
    title: "Accessoire",
    price: 15,
    img: "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg",
    desc: "Petit accessoire pour compléter votre look.",
  },
];

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
    console.log("Added:", product.title);
  };

  return (
    <>
      <Navbar />

      <div className="App">
        <h1 className="text-center my-4">Welcome to my Store</h1>

        <div className="container">
          <div className="row">
            {initialCards.map((item) => (
              <div className="col-md-4 mb-4" key={item.id}>
                <div className="card">
                  <img
                    src={item.img}
                    className="card-img-top"
                    alt={item.title}
                    style={{ height: "250px", objectFit: "cover" }}
                  />

                  <div className="card-body text-center">
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>

                    <p>
                      <strong>Price:</strong> ${item.price}
                    </p>

                    <button
                      className="btn btn-primary"
                      onClick={() => addToCart(item)}
                    >
                      Add Card
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {cart.length > 0 && (
            <div className="alert alert-success mt-4">
              <strong>Added to cart:</strong>{" "}
              {cart.map((c) => c.title + " ($" + c.price + ") ").join(", ")}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
