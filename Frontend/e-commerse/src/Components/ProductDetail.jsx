// src/Components/ProductDetail.jsx
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`http://localhost:8080/api/products/${id}`);
        if (!response.ok) {
          throw new Error(`Server responded with status ${response.status}`);
        }
        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <p className="p-6">Loading product...</p>;
  if (error) return <p className="p-6">Error: {error}</p>;
  if (!product) return <p className="p-6">Product not found.</p>;

  return (
    <div className="p-6 text-black m-auto items-center text-center">
        <div className="bg-amber-50 m-auto">
      <button onClick={() => navigate(-1)} className="mb-4 text-blue-600 underline">
        ← Back
      </button>
      <h1 className="text-2xl font-bold">{product.name}</h1>
      <p>{product.description}</p>
      <p className="font-semibold">${product.price}</p>
      <p className="font-semibold">{product.desc}</p>
      <p className="font-semibold">Product listed on: {product.date}</p>
 
      </div>
    </div>
  );
}

export default ProductDetail;