import { Routes, Route, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CreatePost from "./pages/CreatePost";
import EditPost from "./pages/EditPost";
import PostDetail from "./pages/PostDetail";

// Demo posts for first run
const seedPosts = [
  {
    id: 1,
    title: "Welcome to MYBLogg",
    excerpt: "Your clean, simple React blog starter.",
    content:
      "This is a demo post to show you how the app looks. Create your own posts, edit them, delete them, search by title, and enjoy pagination.",
    author: "Praise Ayesa",
    image: "",
    createdAt: Date.now(),
  },
  {
    id: 2,
    title: "Tips for Writing Better Posts",
    excerpt: "Make the title clear, keep the excerpt punchy.",
    content:
      "Write for people first. Keep your paragraphs short, your images relevant, and your titles descriptive. Excerpts should tease, not tell all.",
    author: "Boluwatife Ayesa",
    image: "",
    createdAt: Date.now() - 1000 * 60 * 60,
  },
];

const LS_KEY = "myblogg_posts_v1";

export default function App() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  // Load from localStorage (if there are no posts)
  useEffect(() => {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      setPosts(JSON.parse(raw));
    } else {
      setPosts(seedPosts);
      localStorage.setItem(LS_KEY, JSON.stringify(seedPosts));
    }
  }, []);


  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(posts));
  }, [posts]);

  const addPost = (post) => {
    const newPost = { ...post, id: Date.now(), createdAt: Date.now() };
    setPosts((p) => [newPost, ...p]);
    toast.success("Post created successfully");
    navigate("/");
  };

  const updatePost = (updated) => {
    setPosts((p) => p.map((x) => (x.id === updated.id ? updated : x)));
    toast.success("Post edited successfully");
    navigate(`/post/${updated.id}`);
  };

  const deletePost = (id) => {
    setPosts((p) => p.filter((x) => x.id !== id));
    toast.success("Post has been successfully deleted");
    navigate("/");
  };

  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home posts={posts} />} />
          <Route path="/create" element={<CreatePost addPost={addPost} />} />
          <Route
            path="/edit/:id"
            element={<EditPost posts={posts} updatePost={updatePost} />}
          />
          <Route
            path="/post/:id"
            element={<PostDetail posts={posts} deletePost={deletePost} />}
          />
        </Routes>
      </main>
      <ToastContainer position="top-center" autoClose={1800} />
    </>
  );
}
