import "../styles/BakeryItems.css";
import { FiShoppingCart } from "react-icons/fi";

import cake1 from "../assets/images/cake1.jpeg";
import cake2 from "../assets/images/cake2.jpeg";
import bread from "../assets/images/bread.jpeg";
import donut from "../assets/images/donut.jpeg";

const products = [
  {
    id: 1,
    name: "Chocolate Cake",
    weight: "500 g",
    price: "₹499",
    image: cake1,
  },
  {
    id: 2,
    name: "Strawberry Cake",
    weight: "1 kg",
    price: "₹699",
    image: cake2,
  },
  {
    id: 3,
    name: "French Bread",
    weight: "300 g",
    price: "₹99",
    image: bread,
  },
  {
    id: 4,
    name: "Chocolate Donut",
    weight: "150 g",
    price: "₹79",
    image: donut,
  },
];

function BakeryItems() {
  return (
    <section className="bakery-items">

      <div className="section-heading">
        <h2>Popular Bakery Items</h2>
        <p>Freshly baked every day with premium ingredients.</p>
      </div>

      <div className="product-grid">

        {products.map((item) => (
          <div className="product-card" key={item.id}>

            <div className="product-image">
              <img src={item.image} alt={item.name} />
            </div>

            <h3>{item.name}</h3>

            <p>{item.weight}</p>

            <div className="bottom">
              <h4>{item.price}</h4>

              <button className="add-cart-btn">
                <FiShoppingCart />
                <span>Add to Cart</span>
              </button>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default BakeryItems;