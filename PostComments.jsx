import { useState } from "react";

export default function App() {
  const [posts, setPosts] = useState([
    { id: 1, title: "Post 1", body: "This is post 1", comments: [] },
    { id: 2, title: "Post 2", body: "This is post 2", comments: [] },
    { id: 3, title: "Post 3", body: "This is post 3", comments: [] },
  ]);

  const [commentInputs, setCommentInputs] = useState({});

  const handleCommentChange = (postId, value) => {
    setCommentInputs((prev) => ({
      ...prev,
      [postId]: value,
    }));
  };

  const handleSubmitComment = (postId) => {
    const commentText = commentInputs[postId]?.trim();

    if (!commentText) return;

    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [...post.comments, commentText],
            }
          : post
      )
    );

    setCommentInputs((prev) => ({
      ...prev,
      [postId]: "",
    }));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Posts</h1>

      {posts.map((post) => (
        <div
          key={post.id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "8px",
          }}
        >
          <h2>{post.title}</h2>
          <p>{post.body}</p>

          <input
            type="text"
            placeholder="Write a comment"
            value={commentInputs[post.id] || ""}
            onChange={(e) => handleCommentChange(post.id, e.target.value)}
            style={{
              padding: "8px",
              width: "70%",
              marginRight: "10px",
            }}
          />

          <button
            onClick={() => handleSubmitComment(post.id)}
            style={{
              padding: "8px 12px",
              backgroundColor: "green",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Submit
          </button>

          <ul style={{ marginTop: "10px" }}>
            {post.comments.map((comment, index) => (
              <li key={index}>{comment}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}