import React from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import RegistrationForm from "./components/RegistrationForm";
import TodoApp from "./components/TodoApp";
import ModalDemo from "./components/ModalDemo";
import PricingTable from "./components/PricingTable";
import Gallery from "./components/Gallery";
import ThemeToggle from "./components/ThemeToggle";
import Dashboard from "./components/Dashboard";

function App() {
  const sectionStyle = {
    marginBottom: "5vh", // relative to viewport height
    paddingLeft: "5%",
    paddingRight: "5%",
  };

  return (
    <div style={{ minHeight: "100vh", paddingTop: "70px" }}>
      <Navbar />

      <div>
        <div style={sectionStyle}>
          <ThemeToggle />
        </div>

        <div style={sectionStyle}>
          <RegistrationForm />
        </div>

        <div style={sectionStyle}>
          <ProductList />
        </div>

        <div style={sectionStyle}>
          <TodoApp />
        </div>

        <div style={sectionStyle}>
          <ModalDemo />
        </div>

        <div style={sectionStyle}>
          <PricingTable />
        </div>

        <div style={sectionStyle}>
          <Gallery />
        </div>

        <div style={sectionStyle}>
          <Dashboard />
        </div>
      </div>
    </div>
  );
}

export default App;
