import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchProductDetails,
  selectProductById
} from "../features/products/productsSlice";

import { addToCart } from "../features/cart/cartSlice";

export default function ProductDetails() {

  const { id } = useParams();

  const dispatch = useDispatch();

  const product = useSelector(
    (state) => selectProductById(state, Number(id))
  );

  useEffect(() => {
    dispatch(fetchProductDetails(id));
  }, [dispatch, id]);

  if (!product) {
    return <h2 className="message">Loading Product...</h2>;
  }

  return (

    <main className="details-page">

      <Link to="/">← Back to Shop</Link>

      <div className="details-card">

        <img src={product.image} alt={product.title}/>

        <div>
          <h1>{product.title}</h1>

          <p>{product.description}</p>

          <h2>
            ₹{(product.price * 83).toFixed(0)}
          </h2>

          <p>⭐ {product.rating.rate}</p>

          <button
            onClick={() => dispatch(addToCart(product))}
          >
            Add to Cart
          </button>
        </div>

      </div>

    </main>
  );
}