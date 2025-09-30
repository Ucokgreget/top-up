import "./App.css";
import { Route, Routes } from "react-router-dom";
import Homepage from "./pages/HomePage";
import CheckoutPage from "./pages/CheckoutPage";
import TransactionCheckPage from "./pages/TransactionCheckPage";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/transaction-check" element={<TransactionCheckPage />} />
      </Routes>
    </>
  );
}

export default App;
