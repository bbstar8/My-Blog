import { useState } from "react";

async function fileToBase64(file) {
  if (!file) return "";
  return await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function CreatePost({ addPost }) {
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");
  const [imageFile, setImageFile] = useState(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    const image = await fileToBase64(imageFile);
    addPost({ title, excerpt, content, author, image });
  };

  return (
    <section className="card form-card">
      <h2 className="form-title">Create Post</h2>
      <form className="form" onSubmit={onSubmit}>
        <label>
          Title <span className="req">*</span>
          <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        </label>

        <label>
          Excerpt <span className="req">*</span>
          <input
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="A short teaser shown on the card"
            required
          />
        </label>

        <label>
          Full Content <span className="req">*</span>
          <textarea
            rows={8}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
        </label>

        <label>
          Author <span className="req">*</span>
          <input value={author} onChange={(e) => setAuthor(e.target.value)} required />
        </label>

        <label>
          Image (optional)
          <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} />
        </label>

        <div className="form-actions">
          <button className="btn btn-primary" type="submit">Create Post</button>
        </div>
      </form>
    </section>
  );
}

