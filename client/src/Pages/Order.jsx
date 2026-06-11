
import { useEffect, useState } from "react";

function Orders() {

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchOrders = async () => {

      try {

        const res = await fetch(
          "http://localhost:5000/api/orders/my-orders",
          {
            headers: {
              Authorization:
                localStorage.getItem("token"),
            },
          }
        );

        const data = await res.json();

        setOrders(data);

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }
    };

    fetchOrders();

  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h1 className="text-2xl font-bold">
          Loading Orders...
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Navbar */}
      <div className="bg-blue-600 text-white shadow">
        <div className="max-w-6xl mx-auto p-4 flex justify-between">

          <h1 className="text-2xl font-bold">
            📦 My Orders
          </h1>

          <a
            href="/"
            className="bg-white text-blue-600 px-4 py-2 rounded"
          >
            Home
          </a>

        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">

        {orders.length === 0 ? (

          <div className="bg-white p-8 rounded-xl shadow text-center">

            <h2 className="text-2xl font-bold">
              No Orders Found
            </h2>

            <p className="text-gray-500 mt-2">
              Place your first order from the store.
            </p>

          </div>

        ) : (

          <div className="space-y-6">

            {orders.map((order) => (

              <div
                key={order._id}
                className="bg-white rounded-xl shadow p-6"
              >

                <div className="flex justify-between mb-4">

                  <h2 className="text-xl font-bold">
                    Order #{order._id.slice(-6)}
                  </h2>

                  <span className="text-green-600 font-bold">
                    ₹{order.total}
                  </span>

                </div>

                <p className="text-gray-500 mb-4">
                  {new Date(
                    order.createdAt
                  ).toLocaleString()}
                </p>

                <div className="space-y-2">

                  {order.items.map(
                    (item, index) => (

                      <div
                        key={index}
                        className="flex justify-between border-b pb-2"
                      >
                        <span>
                          {item.name}
                        </span>

                        <span>
                          ₹{item.price}
                        </span>
                      </div>

                    )
                  )}

                </div>

                <div className="mt-4">

                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                    Order Placed
                  </span>

                </div>

              </div>

            ))}
          </div>

        )}

      </div>

    </div>
  );
}

export default Orders;
