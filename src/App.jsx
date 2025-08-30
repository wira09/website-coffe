// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Dashboard from "./components/Dashboard";
import Menu from "./components/Menu"
import Order from "./components/Order";
import Footer from "./components/Footer";

function App() {
  return (
    // <Router>
        <div className="min-h-screen">
          <Navbar />
          <Dashboard/>
          <Menu/>
          <Order/>
          <Footer/>
          {/* <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/menu" element={<Menu />} />
          </Routes> */}
        </div>
    // </Router>
  );
}

export default App;
