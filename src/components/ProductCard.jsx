import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";

import { addToCart } from "../features/cart/cartSlice";

export default function ProductCard({ product }) {

  const dispatch = useDispatch();

  return (

    <div className="product-card pop-in">

      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.title}
        />
      </Link>

      <h3>{product.title}</h3>

      <p className="price">
        ₹{(product.price * 83).toFixed(0)}
      </p>

      <p>⭐ {product.rating?.rate}</p>

      <button
        onClick={() => dispatch(addToCart(product))}
      >
        Add to Cart
      </button>

      <Link to={`/product/${product.id}`}>
        View Details
      </Link>

    </div>
  );
}