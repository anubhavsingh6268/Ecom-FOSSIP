import React from "react";

const OrderRow = ({ order }) => {
  return (
    <tr>
      <td>
        <input type="checkbox" />
      </td>

      <td className="order-id">{order.orderId}</td>

      <td>{order.date}</td>

      <td>
        <div className="customer-cell">
          <div className="avatar">{order.initials}</div>

          <span>{order.customer}</span>
        </div>
      </td>

      <td>
        <span className={`status-badge ${order.status.toLowerCase()}`}>
          {order.status}
        </span>
      </td>

      <td>{order.payment}</td>

      <td className="amount">${order.total}</td>

      <td>
        <button className="details-btn">View Details</button>
      </td>
    </tr>
  );
};

export default OrderRow;
