import { Home } from "./pages/Home";
import { NotFoundPage } from "./pages/NotFoundPage";
import { Route, Routes } from "react-router";

function App() {
  return (
    <>
      <h1>Welcome to BillFlow</h1>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;
