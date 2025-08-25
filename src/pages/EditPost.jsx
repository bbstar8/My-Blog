import { useNavigate, useParams } from "react-router-dom";
import { useMemo, useState } from "react";
import { toast } from "react-toastify";

async function fileToBase64(file) {
  if (!file) return "";
  return await new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}

export default function EditPost({ posts, updatePost }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = useMemo(() => posts.find((p) => p.id === Number(id)), [posts, id]);

  const [title, setTitle] = useState(post?.title || "");
  const [excerpt, setExcerpt] = useState(post?.excerpt || "");
  const [content, setContent] = useState(post?.content || "");
  const [author, setAuthor] = useState(post?.author || "");
  const [imageFile, setImageFile] = useState(null);

  if (!post) return <p className="no-posts">Post not found.</p>;

  const onSubmit = async (e) => {
    e.preventDefault();
    let image = post.image;
    if (imageFile) image = await fileToBase64(imageFile);

    updatePost({ ...post, title, excerpt, content, author, image });
    toast.success("Post edited successfully");
    navigate(`/post/${post.id}`);
  };

  return (
    <section className="card form-card">
      <h2 className="form-title">Edit Post</h2>
      <form className="form" onSubmit={onSubmit}>
        <label>
          Title <span className="req">*</span>
          <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        </label>

        <label>
          Excerpt <span className="req">*</span>
          <input value={excerpt} onChange={(e) => setExcerpt(e.target.value)} required />
        </label>

        <label>
          Full Content <span className="req">*</span>
          <textarea rows={8} value={content} onChange={(e) => setContent(e.target.value)} required />
        </label>

        <label>
          Author <span className="req">*</span>
          <input value={author} onChange={(e) => setAuthor(e.target.value)} required />
        </label>

        <label>
          Replace Image (optional)
          <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} />
        </label>

        <div className="form-actions">
          <button className="btn btn-primary" type="submit">Update Post</button>
          <button className="btn" type="button" onClick={() => navigate(-1)}>Cancel</button>
        </div>
      </form>
    </section>
  );
}


