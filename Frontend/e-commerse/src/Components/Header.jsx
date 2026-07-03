const Header = ({ onProductsClick }) => {
  return (
    <header className="bg-gray-950 text-slate-100 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex gap-6">
          <h1 className="text-2xl font-bold">ShopNow</h1>
          <div className="text-lg">
            <a href="/" className="hover:text-white">
              HOME
            </a>
          </div>
        </div>
        <nav className="flex gap-4 text-sm text-slate-300">
          
           <a href="#"
            className="hover:text-white"
            onClick={(e) => {
              e.preventDefault();
              onProductsClick();
            }}
          >
            Products
          </a>
          <a href="#" className="hover:text-white">About</a>
          <a href="#" className="hover:text-white">Contact</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;