import { useNavigate } from "react-router-dom";

export default function PostCard({ post }) {
  const navigate = useNavigate();
  return (
    <article
      className="card post-card"
      onClick={() => navigate(`/post/${post.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && navigate(`/post/${post.id}`)}
    >
      {post.image ? (
        <img className="card-img" src={post.image} alt={post.title} />
      ) : (
        <div className="card-img placeholder">No Image</div>
      )}

      <div className="card-body">
        <h3 className="card-title">{post.title}</h3>
        <p className="card-excerpt">{post.excerpt}</p>
        <p className="card-meta">By {post.author}</p>
      </div>
    </article>
  );
}






