import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import { Customers } from "./pages/Customers";
import { Bills } from "./pages/Bills";
import { BillsItems } from "./pages/BillsItems";
import { NotFoundPage } from "./pages/NotFoundPage";
import { Header } from "./components/Header";
import { Route, Routes } from "react-router";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        <Route path="/customers" element={<Customers />} />
        <Route path="/bills" element={<Bills />} />
        <Route path="/billsitems" element={<BillsItems />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;
