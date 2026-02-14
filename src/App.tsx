import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import YayPage from "./pages/YayPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/yay" element={<YayPage />} />
      </Routes>
    </BrowserRouter>
  );
}
