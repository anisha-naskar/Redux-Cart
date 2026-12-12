import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  ShoppingBag,
  Moon,
  Sun
} from "lucide-react";

import { toggleDarkMode } from "../features/preferences/preferencesSlice";

import { selectCartCount } from "../features/cart/cartSlice";

export default function Header() {

  const dispatch = useDispatch();

  const count = useSelector(selectCartCount);

  const dark = useSelector(
    (state) => state.preferences.darkMode
  );

  return (

    <header className="navbar">

      <Link to="/" className="logo">
        ❄ IceCart
      </Link>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/orders">Orders</Link>
        <Link to="/login">Login</Link>
      </nav>

      <div className="nav-actions">

        <button
          onClick={() => dispatch(toggleDarkMode())}
          className="icon-btn"
          aria-label="Toggle night mode"
        >
          {dark ? <Sun /> : <Moon />}
        </button>

        <Link to="/cart" className="cart-icon">
          <ShoppingBag />
          <span>{count}</span>
        </Link>

      </div>

    </header>
  );
}