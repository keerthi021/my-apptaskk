import React from "react";
import Card from "./Card";

const products = [
  {
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400&h=300&fit=crop",
    title: "FJALLRAVEN - Foldsack No.1 Backpack",
    description: "Perfect pack for everyday use and walks in the forest.",
    buttonText: "Buy Now",
  },
  {
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop",
    title: "Mens Casual Premium Slim Fit T-Shirts",
    description: "Slim-fitting style, contrast raglan long sleeve, three-button henley placket.",
    buttonText: "Buy Now",
  },
  {
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=300&fit=crop",
    title: "Mens Cotton Jacket",
    description: "Great outerwear jackets for Spring/Autumn/Winter.",
    buttonText: "Buy Now",
  },
];

const ProductList = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: "100px",
      }}
    >
      {products.map((product, i) => (
        <Card
          key={i}
          image={product.image}
          title={product.title}
          description={product.description}
          buttonText={product.buttonText}
        />
      ))}
    </div>
  );
};

export default ProductList;
