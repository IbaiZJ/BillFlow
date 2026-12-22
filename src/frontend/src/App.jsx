import { Navigate, Route, Routes } from "react-router";
import { Header } from "./components/Header";
import { RecordsLayout } from "./components/RecordsLayout";
import { RequireAuth } from "./components/RequireAuth";
import { Bills } from "./pages/Bills";
import { BillsItems } from "./pages/BillsItems";
import { Customers } from "./pages/Customers";
import { Login } from "./pages/Login";
import { NotFoundPage } from "./pages/NotFoundPage";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Navigate to="/customers" replace />} />

        <Route element={<RecordsLayout />}>
          <Route path="/customers" element={<Customers />} />

          <Route element={<RequireAuth />}>
            <Route path="/bills" element={<Bills />} />
            <Route path="/billsitems" element={<BillsItems />} />
          </Route>
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;
