import React, { useState } from "react";

const PostForm = ({ onSubmit, initialData }) => {
  const [title, setTitle] = useState(initialData?.title || "");
  const [content, setContent] = useState(initialData?.content || "");
  const [author, setAuthor] = useState(initialData?.author || "");
  const [image, setImage] = useState(initialData?.image || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ title, content, author, image });
  };

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Post Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        required
      />
      <textarea
        placeholder="Write your content..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
      />
      <input
        type="file"
        accept="image/*"
        onChange={(e) =>
          setImage(URL.createObjectURL(e.target.files[0]))
        }
      />
      <button type="submit">Save Post</button>
    </form>
  );
};

export default PostForm;
