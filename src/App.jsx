import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import List from "./pages/List";
import Detail from "./pages/Detail";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
        <div className="container mx-auto p-6">
          <h1 className="text-4xl font-bold text-white mb-8 text-center drop-shadow-lg">
            Pokémon Gallery
          </h1>
          <Routes>
            <Route path="/" element={<List />} />
            <Route path="/pokemon/:name" element={<Detail />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
