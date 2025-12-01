import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import CardList from "./components/CardList";
import SingleView from "./components/SingleView";
import products from "./data/products.json";

function App() {
  const [search, setSearch] = useState("");

  return (
    <Router>
      <Header search={search} setSearch={setSearch} />

      <Routes>
        <Route
          path="/"
          element={<CardList products={products} search={search} />}
        />
        <Route
          path="/product/:id"
          element={<SingleView products={products} />}
        />
      </Routes>
    </Router>
  );
}

export default App;
