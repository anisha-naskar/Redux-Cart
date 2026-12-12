import { useEffect, useMemo, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import {
  fetchProducts,
  selectAllProducts
} from "../features/products/productsSlice";

import ProductCard from "../components/ProductCard";

export default function Shop() {

  const dispatch = useDispatch();

  const products = useSelector(selectAllProducts);

  const { status, error } = useSelector(
    (state) => state.products
  );

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("all");

  const [sort, setSort] = useState("default");

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  const filteredProducts = useMemo(() => {

    let result = products.filter((product) => {

      const matchesSearch =
        product.title.toLowerCase().includes(
          search.toLowerCase()
        );

      const matchesCategory =
        category === "all" ||
        product.category === category;

      return matchesSearch && matchesCategory;
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
      result.sort(
        (a, b) => b.rating.rate - a.rating.rate
      );
    }

    return result;

  }, [products, search, category, sort]);

  return (

    <main className="container">

      <section className="hero">
        <div>
          <h1>Find Your Favourite Things</h1>

          <p>
            Discover amazing products at amazing prices.
          </p>

          <a href="#products" className="main-btn">
            Shop Now →
          </a>
        </div>

        <div className="hero-icon">❄</div>
      </section>

      <section id="products">

        <h2>Explore Products</h2>

        <div className="filters">

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            <option value="electronics">Electronics</option>
            <option value="jewelery">Jewellery</option>
            <option value="men's clothing">Men's Clothing</option>
            <option value="women's clothing">Women's Clothing</option>
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Default Sorting</option>
            <option value="low">Price Low to High</option>
            <option value="high">Price High to Low</option>
            <option value="rating">Top Rated</option>
          </select>

        </div>

        {status === "loading" && (
          <h3 className="message">Loading Products...</h3>
        )}

        {status === "failed" && (
          <div className="message">
            <p>{error}</p>
            <button onClick={() => dispatch(fetchProducts())}>
              Retry
            </button>
          </div>
        )}

        {status === "succeeded" && filteredProducts.length === 0 && (
          <h3 className="message">No Products Found</h3>
        )}

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

      </section>

    </main>
  );
}