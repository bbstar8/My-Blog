import { Link, useNavigate, useParams } from "react-router-dom";
import { useMemo, useState } from "react";
import DeleteModal from "../components/DeleteModal";

export default function PostDetail({ posts, deletePost }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = useMemo(() => posts.find((p) => p.id === Number(id)), [posts, id]);

  const [open, setOpen] = useState(false);

  if (!post) return <p className="no-posts">Post not found.</p>;

  return (
    <article className="card detail-card">
      {post.image ? (
        <img className="detail-img" src={post.image} alt={post.title} />
      ) : null}

      <h1 className="detail-title">{post.title}</h1>
      <p className="detail-meta">By {post.author}</p>
      <div className="detail-content">{post.content}</div>

      <div className="detail-actions">
        <Link className="btn" to={`/edit/${post.id}`}>Edit</Link>
        <button className="btn btn-danger" onClick={() => setOpen(true)}>Delete</button>
      </div>

      <DeleteModal
        open={open}
        onClose={() => setOpen(false)}
        onConfirm={() => {
          setOpen(false);
          deletePost(post.id);
          navigate("/");
        }}
      />
    </article>
  );
}


