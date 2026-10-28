import Navbar from "./components/Navbar/Navbar";
import Sidebar from "./components/Sidebar/Sidebar";
import {Routes, Route} from "react-router-dom";
import List from "./pages/List/List";
import Add from "./pages/Add/Add";
import Order from "./pages/Orders/Order";

const App = () => {
  return (
    <>
    <Navbar />
    <hr />
    <div className="app-content">
      <Sidebar />
      <Routes>
        <Route path="/" element={<List />} />
        <Route path="/add" element={<Add />} />
        <Route path="/list" element={<List />} />
        <Route path="/orders" element={<Order />} />
      </Routes>
    </div>
    </>
  )
}

export default App