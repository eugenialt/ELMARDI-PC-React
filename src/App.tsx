import { Routes, Route } from "react-router";
import { Home } from "./pages/Home/Home";
import { Footer } from "./Components/Footer/Footer";
import { Header } from "./Components/Header/Header";
import { Services } from "./pages/Services/Services";
import { About } from "./pages/About/About";
function App() {
  return (
    <>
    <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About/>} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
