import React from "react";
import PostCard from "components/PostCard";

const PostList = ({ posts, onView, onEdit, onDelete }) => {
  if (posts.length === 0) {
    return <p className="no-posts">No posts found.</p>;
  }

  return (
    <div className="post-list">
      {posts.map((post, index) => (
        <PostCard
          key={index}
          post={post}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default PostList;



