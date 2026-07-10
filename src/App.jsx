import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import "./style.css";

function App() {
  return (
    <div className="bg-bg min-h-screen">
      <Navbar />
      <Home />
      <Footer />
    </div>
  );
}

export default App;
