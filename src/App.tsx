import { Routes, Route } from "react-router";
import { Home } from "./pages/Home/Home";
import { Footer } from "./Components/Footer/Footer";
import { Header } from "./Components/Header/Header";
function App() {
  return (
    <>
    <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
