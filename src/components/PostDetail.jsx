import React from "react";

const PostDetail = ({ post, onBack }) => {
  if (!post) return <p>No post selected.</p>;

  return (
    <div className="post-detail">
      {post.image && <img src={post.image} alt={post.title} />}
      <h1>{post.title}</h1>
      <p className="author">By {post.author}</p>
      <p>{post.content}</p>
      <button onClick={onBack}>Back</button>
    </div>
  );
};

export default PostDetail;

