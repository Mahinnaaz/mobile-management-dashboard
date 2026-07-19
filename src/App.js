import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import MobileList from "./pages/MobileList";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/mobiles" element={<MobileList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;