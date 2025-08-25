import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const initialQ = useMemo(() => {
    const sp = new URLSearchParams(location.search);
    return sp.get("q") || "";
  }, [location.search]);

  const [q, setQ] = useState(initialQ);


  useEffect(() => {
    setQ(initialQ);
  }, [initialQ]);

  const handleChange = (val) => {
    setQ(val);
    const sp = new URLSearchParams(location.search);
    if (val) sp.set("q", val);
    else sp.delete("q");
    navigate({ pathname: "/", search: sp.toString() }, { replace: false });
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo" aria-label="Go Home">
        MYBLogg
      </Link>

      <input
        className="nav-search"
        type="text"
        placeholder="Search posts..."
        value={q}
        onChange={(e) => handleChange(e.target.value)}
      />

      <Link className="btn btn-primary" to="/create">
        + Create Post
      </Link>
    </nav>
  );
}
