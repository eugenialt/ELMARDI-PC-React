import { Routes, Route } from "react-router";
import { Home } from "./pages/Home/Home";
function App() {
  return (
    <>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
