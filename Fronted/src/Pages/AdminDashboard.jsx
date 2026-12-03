
import { useEffect, useState } from "react";
import {
  Package,
  ShoppingBag,
  Users,
  IndianRupee
} from "lucide-react";
import api from "../services/api";
import "./admin.css";

function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const response = await api.get("/orders");
      setOrders(response.data.orders || []);
    } catch (error) {
      console.log(error);
      alert(
        error.response?.data?.message ||
        "Unable to load orders"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Update Order Status
  const updateStatus = async (orderId, status) => {
    try {
      await api.patch(`/orders/${orderId}/status`, {
        status
      });

      alert("Order status updated successfully!");
      fetchOrders();

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Status update failed"
      );
    }
  };

  const totalRevenue = orders.reduce(
    (sum, order) => sum + order.totalAmount,
    0
  );

  const totalCustomers = new Set(
    orders.map(order => order.user?._id).filter(Boolean)
  ).size;

  if (loading) {
    return <h2 className="admin-loading">Loading Dashboard...</h2>;
  }

  return (
    <div className="admin-dashboard">

      <div className="admin-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Welcome to GreenCart Admin Panel</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="admin-stats">

        <div className="stat-card">
          <ShoppingBag />
          <div>
            <p>Total Orders</p>
            <h2>{orders.length}</h2>
          </div>
        </div>

        <div className="stat-card">
          <IndianRupee />
          <div>
            <p>Order Value</p>
            <h2>₹{totalRevenue}</h2>
          </div>
        </div>

        <div className="stat-card">
          <Users />
          <div>
            <p>Customers</p>
            <h2>{totalCustomers}</h2>
          </div>
        </div>

        <div className="stat-card">
          <Package />
          <div>
            <p>Processing</p>
            <h2>
              {orders.filter(
                order => order.status === "Processing"
              ).length}
            </h2>
          </div>
        </div>

      </div>

      {/* Orders Table */}
      <div className="admin-orders">

        <h2>Manage Orders</h2>

        {orders.length === 0 ? (
          <p>No orders available.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Products</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Update Status</th>
                </tr>
              </thead>

              <tbody>
                {orders.map(order => (
                  <tr key={order._id}>

                    <td>{order._id.slice(-6)}</td>

                    <td>
                      {order.user?.name || "Unknown"}
                      <br />
                      <small>
                        {order.user?.email || ""}
                      </small>
                    </td>

                    <td>
                      {order.items.map(item => (
                        <div key={item._id || item.product}>
                          {item.name} × {item.quantity}
                        </div>
                      ))}
                    </td>

                    <td>₹{order.totalAmount}</td>

                    <td>
                      <span className={`status ${order.status.toLowerCase()}`}>
                        {order.status}
                      </span>
                    </td>

                    <td>
                      <select
                        value={order.status}
                        onChange={(e) =>
                          updateStatus(order._id, e.target.value)
                        }
                      >
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>

    </div>
  );
}

export default AdminDashboard;
