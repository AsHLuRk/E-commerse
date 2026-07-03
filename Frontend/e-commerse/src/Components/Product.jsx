// src/components/Product.jsx
function Product({ product, onClick }) {
  const { id , name, brand, price, available } = product;

  return (
<div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300 w-64 cursor-pointer" onClick={onClick}>
  <h3 className="text-lg font-bold text-gray-900 mb-1">{name}</h3>
  <p className="text-sm text-gray-500 mb-3">{brand}</p>
  <p className="text-xl font-semibold text-gray-800 mb-4">₹{price}</p>
  <button 
    disabled={!available}
    className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
      available 
        ? "bg-blue-600 hover:bg-blue-700 text-white" 
        : "bg-gray-200 text-gray-400 cursor-not-allowed"
    }`}
  >
    {available ? "Add to Cart" : "Out of Stock"}
  </button>
</div>
  );
}

export default Product;