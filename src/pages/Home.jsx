import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import PostCard from "../components/PostCard";
import Pagination from "../components/Pagination";

const PER_PAGE = 6;

export default function Home({ posts }) {
  const { search } = useLocation();
  const q = useMemo(() => new URLSearchParams(search).get("q") || "", [search]);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return term ? posts.filter((p) => p.title.toLowerCase().includes(term)) : posts;
  }, [posts, q]);

  const [page, setPage] = useState(1);


  useEffect(() => {
    setPage(1);
  }, [q]);

  const start = (page - 1) * PER_PAGE;
  const current = filtered.slice(start, start + PER_PAGE);

  return (
    <>
      {filtered.length === 0 ? (
        <p className="no-posts">No posts found.</p>
      ) : (
        <>
          <div className="grid">
            {current.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
          <Pagination
            total={filtered.length}
            perPage={PER_PAGE}
            page={page}
            onChange={setPage}
          />
        </>
      )}
    </>
  );
}


