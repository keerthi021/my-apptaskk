import React from "react";
import "./PricingTable.css";

const PricingTable = () => {
  const plans = [
    {
      name: "Basic",
      price: "$10/mo",
      features: ["Feature 1", "Feature 2"],
      recommended: false,
    },
    {
      name: "Standard",
      price: "$20/mo",
      features: ["Feature 1", "Feature 2", "Feature 3"],
      recommended: true, // Highlight this plan
    },
    {
      name: "Premium",
      price: "$30/mo",
      features: ["Feature 1", "Feature 2", "Feature 3", "Feature 4"],
      recommended: false,
    },
  ];

  return (
    <div className="pricing-container">
      {plans.map((plan, i) => (
        <div
          key={i}
          className={`pricing-card ${plan.recommended ? "recommended" : ""}`}
        >
          <h3>{plan.name}</h3>
          <p className="price">{plan.price}</p>
          <ul>
            {plan.features.map((f, idx) => (
              <li key={idx}>{f}</li>
            ))}
          </ul>
          <button>Choose</button>
        </div>
      ))}
    </div>
  );
};

export default PricingTable;
