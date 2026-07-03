// src/App.jsx
import { useState, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Product from "./Components/Product";
import Header from "./Components/Header";
import ProductDetail from "./Components/ProductDetail";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("http://localhost:8080/api/products");
      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }
      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleClick = (id) => {
    navigate(`/products/${id}`);
  };

  return (
    <div>
      <Header onProductsClick={() => navigate("/")} />

      <Routes>
        <Route
          path="/"
          element={
            <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-6 p-6">
              {loading && <p>Loading products...</p>}
              {error && <p>Error: {error}</p>}
              {!loading && !error && products.length === 0 && (
                <p>No products found.</p>
              )}
              {!loading &&
                !error &&
                products.map((product) => (
                  <Product
                    key={product.id}
                    product={product}
                    onClick={() => handleClick(product.id)}
                  />
                ))}
            </div>
          }
        />
        <Route path="/products/:id" element={<ProductDetail />} />
      </Routes>
    </div>
  );
}

export default App;