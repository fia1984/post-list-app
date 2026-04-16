import { useEffect, useState } from "react";
import PostForm from "./PostForm";

export default function App() {
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState({});
  const [commentInputs, setCommentInputs] = useState({});
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((error) => console.log("Error fetching posts:", error));
  }, []);

  const addPost = (newPost) => {
    setPosts([newPost, ...posts]);
    setShowForm(false);
  };

  const loadComments = (postId) => {
    if (comments[postId]) return;

    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments?_limit=3`)
      .then((res) => res.json())
      .then((data) => {
        setComments((prev) => ({
          ...prev,
          [postId]: data,
        }));
      })
      .catch((error) => console.log("Error fetching comments:", error));
  };

  const handleCommentChange = (postId, value) => {
    setCommentInputs((prev) => ({
      ...prev,
      [postId]: value,
    }));
  };

  const addComment = (postId) => {
    const text = commentInputs[postId];

    if (!text || text.trim() === "") return;

    const newComment = {
      id: Date.now(),
      name: "Your Comment",
      body: text,
    };

    setComments((prev) => ({
      ...prev,
      [postId]: prev[postId] ? [...prev[postId], newComment] : [newComment],
    }));

    setCommentInputs((prev) => ({
      ...prev,
      [postId]: "",
    }));
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px", fontFamily: "Arial" }}>
      <h1>Posts App</h1>

      <button
        onClick={() => setShowForm(!showForm)}
        style={{
          padding: "10px 16px",
          border: "none",
          borderRadius: "6px",
          backgroundColor: "#007bff",
          color: "white",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        {showForm ? "Close Form" : "Create Post"}
      </button>

      {showForm && <PostForm addPost={addPost} />}

      {posts.map((post) => (
        <div
          key={post.id}
          style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "15px",
            marginBottom: "20px",
            backgroundColor: "#f9f9f9",
          }}
        >
          <h2>{post.title}</h2>
          <p>{post.body}</p>

          <button
            onClick={() => loadComments(post.id)}
            style={{
              padding: "8px 14px",
              border: "none",
              borderRadius: "6px",
              backgroundColor: "#28a745",
              color: "white",
              cursor: "pointer",
              marginTop: "10px",
            }}
          >
            Show Comments
          </button>

          <div style={{ marginTop: "15px" }}>
            {comments[post.id] &&
              comments[post.id].map((comment) => (
                <div
                  key={comment.id}
                  style={{
                    backgroundColor: "white",
                    border: "1px solid #eee",
                    borderRadius: "8px",
                    padding: "10px",
                    marginBottom: "10px",
                  }}
                >
                  <h4 style={{ margin: "0 0 5px 0" }}>{comment.name}</h4>
                  <p style={{ margin: 0 }}>{comment.body}</p>
                </div>
              ))}
          </div>

          <div style={{ marginTop: "15px" }}>
            <textarea
              placeholder="Write a comment..."
              value={commentInputs[post.id] || ""}
              onChange={(e) => handleCommentChange(post.id, e.target.value)}
              style={{
                width: "100%",
                minHeight: "80px",
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                marginBottom: "10px",
              }}
            />

            <button
              onClick={() => addComment(post.id)}
              style={{
                padding: "8px 14px",
                border: "none",
                borderRadius: "6px",
                backgroundColor: "#198754",
                color: "white",
                cursor: "pointer",
              }}
            >
              Submit Comment
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}