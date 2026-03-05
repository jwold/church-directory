import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DirectoryProvider, useDirectory } from "./context/DirectoryContext";
import Login from "./components/Login";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Families from "./pages/Families";
import FamilyDetail from "./pages/FamilyDetail";
import Groups from "./pages/Groups";
import Staff from "./pages/Staff";
import Birthdays from "./pages/Birthdays";
import "./index.css";

function AppRoutes() {
  const { isAuthenticated } = useDirectory();
  if (!isAuthenticated) return <Login />;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="families" element={<Families />} />
          <Route path="families/:id" element={<FamilyDetail />} />
          <Route path="groups" element={<Groups />} />
          <Route path="staff" element={<Staff />} />
          <Route path="birthdays" element={<Birthdays />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <DirectoryProvider>
      <AppRoutes />
    </DirectoryProvider>
  );
}
