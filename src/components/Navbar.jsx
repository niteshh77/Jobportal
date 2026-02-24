import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="bg-gray-900 text-white p-4 flex justify-between">
      <h1 className="text-xl font-bold">JobPortal</h1>

      <div className="space-x-4">
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/post-job">Post Job</Link>
    
      </div>
    </div>
  );
}

export default Navbar;