import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-indigo-500 text-white p-4">
      <Link to="/" className="font-bold text-lg">Pokédex</Link>
    </nav>
  );
}
