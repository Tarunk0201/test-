import react from "react";
import Home from "./componet/home";
import Navbar from "./componet/Navbar";
import Stays from "./componet/Stays";

function App() {
  return (
    <>
      <div className="bg-gray-600 h-screen">
        <Navbar />
        <Home />
        <Stays />
      </div>
    </>
  );
}

export default App;
