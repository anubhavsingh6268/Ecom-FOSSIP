import React from "react";
import OrderRow from "./OrderRow";

const tabs = ["All Orders", "Pending", "Shipped", "Delivered", "Cancelled"];

const OrdersTable = ({ orders, activeTab, setActiveTab }) => {
  return (
    <div className="table-card">
      <div className="table-header">
        <div className="tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={activeTab === tab ? "active-tab" : ""}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="actions">
          <button>Print Invoices</button>
          <button>Export CSV</button>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th></th>
            <th>ORDER ID</th>
            <th>DATE</th>
            <th>CUSTOMER</th>
            <th>STATUS</th>
            <th>PAYMENT</th>
            <th>TOTAL</th>
            <th>ACTIONS</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <OrderRow key={order.id} order={order} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrdersTable;
