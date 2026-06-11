
import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    const savedCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    setCart(savedCart);
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );
  }, [cart]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    const updated = [...cart];
    updated.splice(index, 1);
    setCart(updated);
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  const placeOrder = async () => {

    if (!token) {
      alert("Please Login First");
      return;
    }

    try {

      const res = await fetch(
        "http://localhost:5000/api/orders",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: token,
          },
          body: JSON.stringify({
            items: cart,
            total,
          }),
        }
      );

      const data = await res.json();

      alert(data.message);

      setCart([]);

    } catch (error) {

      console.log(error);

    }
  };

  const filteredProducts = products.filter(
    (product) =>
      product.name
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Navbar */}
      <nav className="bg-blue-600 text-white shadow">

        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          <h1 className="text-2xl font-bold">
            🛒 My Store
          </h1>

          <div className="flex items-center gap-3">

            <span className="bg-white text-blue-600 px-3 py-1 rounded">
              Cart: {cart.length}
            </span>

            {token ? (
              <>
                <a
                  href="/orders"
                  className="bg-white text-blue-600 px-4 py-2 rounded"
                >
                  Orders
                </a>

                <button
                  onClick={() => {
                    localStorage.removeItem("token");
                    window.location.href =
                      "/auth";
                  }}
                  className="bg-red-500 px-4 py-2 rounded"
                >
                  Logout
                </button>
              </>
            ) : (
              <a
                href="/auth"
                className="bg-white text-blue-600 px-4 py-2 rounded"
              >
                Login
              </a>
            )}

          </div>

        </div>

      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-6">

        <input
          type="text"
          placeholder="Search Products..."
          className="w-full p-3 rounded-lg border mb-6"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <div className="grid md:grid-cols-3 gap-6">

          {filteredProducts.map((product) => (

            <div
              key={product._id}
              className="bg-white rounded-xl shadow p-4"
            >

              <img
                src={product.image}
                alt={product.name}
                className="h-56 w-full object-cover rounded"
              />

              <h3 className="text-xl font-semibold mt-3">
                {product.name}
              </h3>

              <p className="text-green-600 font-bold mt-2">
                ₹{product.price}
              </p>

              <button
                onClick={() =>
                  addToCart(product)
                }
                className="bg-blue-600 text-white w-full py-2 rounded mt-3"
              >
                Add To Cart
              </button>

            </div>

          ))}

        </div>

        {/* Cart */}
        <div className="bg-white rounded-xl shadow p-6 mt-10">

          <h2 className="text-2xl font-bold mb-4">
            Shopping Cart
          </h2>

          {cart.length === 0 ? (
            <p>No items in cart</p>
          ) : (
            cart.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center border-b py-3"
              >
                <div>
                  <p>{item.name}</p>
                  <p className="text-green-600">
                    ₹{item.price}
                  </p>
                </div>

                <button
                  onClick={() =>
                    removeFromCart(index)
                  }
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Remove
                </button>

              </div>
            ))
          )}

          <h3 className="text-xl font-bold mt-4">
            Total: ₹{total}
          </h3>

          <button
            onClick={placeOrder}
            className="bg-green-600 text-white px-5 py-2 rounded mt-4"
          >
            Place Order
          </button>

        </div>

      </div>

    </div>
  );
}

export default App;

