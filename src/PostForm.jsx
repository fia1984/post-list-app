import { useState } from "react";

export default function PostForm({ addPost }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newPost = {
      id: Date.now(),
      title: title,
      body: body,
    };

    addPost(newPost);

    setTitle("");
    setBody("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "15px",
        marginBottom: "20px",
        backgroundColor: "#ffffff",
      }}
    >
      <h2>Create New Post</h2>

      <input
        type="text"
        placeholder="Enter post title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "10px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />

      <textarea
        placeholder="Enter post body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        required
        style={{
          width: "100%",
          minHeight: "100px",
          padding: "10px",
          marginBottom: "10px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />

      <button
        type="submit"
        style={{
          padding: "10px 16px",
          border: "none",
          borderRadius: "6px",
          backgroundColor: "#28a745",
          color: "white",
          cursor: "pointer",
        }}
      >
        Submit Post
      </button>
    </form>
  );
}