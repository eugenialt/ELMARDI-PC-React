import { Routes, Route } from "react-router";
import { Home } from "./pages/Home/Home";
import { Footer } from "./Components/Footer/Footer";
import { Header } from "./Components/Header/Header";
import { Services } from "./pages/Services/Services";
import { About } from "./pages/About/About";
import { СustomsRepresentative } from "./pages/СustomsRepresentative/СustomsRepresentative";
import { Documentation } from "./pages/Documentation/Documentation";
import { WarehouseServices } from "./pages/WarehouseServices/WarehouseServices";
import { TransportServices } from "./pages/TransportServices/TransportServices";
function App() {
  return (
    <>
    <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About/>} />
          <Route path="/customer" element={<СustomsRepresentative />} />
          <Route path="/documentation" element={<Documentation />} />
          <Route path="/warehouseservices" element={<WarehouseServices />} />
          <Route path="/transportservices" element={<TransportServices />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
