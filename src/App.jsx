import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Categories from "./pages/Categories";

import Layout from "./components/Layout";
import Orders from "./pages/Orders";
import Sales from "./pages/Sales";

function App() {
  return (
    <Routes>
      {/* Login page (no sidebar/header) */}
      <Route path="/" element={<Login />} />

      {/* Pages with Sidebar + Header */}
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/products" element={<Products />} />
       <Route path="/categories" element={<Categories />} />
       <Route path="/Orders" element={<Orders />} />
       <Route path="/Sales" element={<Sales />} />
      </Route>
    </Routes>
  );
}

export default App;