import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Matricula from "./Matricula";
import Login from "./Login";
import Admin from "./Admin";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/matricula" element={<Matricula/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/admin" element={<Admin/>}/>
      </Routes>
    </BrowserRouter>
  );
}
