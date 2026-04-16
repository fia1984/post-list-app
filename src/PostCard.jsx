import { useState } from "react";

export default function PostCard({ post }) {
  const [comments, setComments] = useState([]);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [loadingComments, setLoadingComments] = useState(false);

  const fetchComments = async () => {
    try {
      setLoadingComments(true);
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${post.id}/comments`
      );
      const data = await response.json();
      setComments(data);
    } catch (error) {
      console.log("Error fetching comments:", error);
    } finally {
      setLoadingComments(false);
    }
  };

  const handleToggleComments = async () => {
    const nextValue = !showComments;
    setShowComments(nextValue);

    if (nextValue && comments.length === 0) {
      await fetchComments();
    }
  };

  const handleAddComment = () => {
    if (commentText.trim() === "") return;

    const newComment = {
      id: Date.now(),
      name: "You",
      email: "you@example.com",
      body: commentText,
    };

    setComments((prevComments) => [newComment, ...prevComments]);
    setCommentText("");
  };

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>{post.title}</h2>
      <p style={styles.body}>{post.body}</p>

      <button onClick={handleToggleComments} style={styles.button}>
        {showComments ? "Hide Comments" : "Show Comments"}
      </button>

      {showComments && (
        <div style={styles.commentSection}>
          <h3 style={styles.commentHeading}>Comments</h3>

          {loadingComments ? (
            <p>Loading comments...</p>
          ) : comments.length > 0 ? (
            comments.map((comment) => (
              <div key={comment.id} style={styles.commentBox}>
                <strong>{comment.name}</strong>
                <p style={styles.commentText}>{comment.body}</p>
              </div>
            ))
          ) : (
            <p>No comments yet.</p>
          )}

          <div style={styles.inputSection}>
            <input
              type="text"
              placeholder="Write a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              style={styles.input}
            />
            <button onClick={handleAddComment} style={styles.submitButton}>
              Submit Comment
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: "#ffffff",
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "20px",
    marginBottom: "20px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  },
  title: {
    fontSize: "22px",
    marginBottom: "10px",
    textTransform: "capitalize",
  },
  body: {
    fontSize: "16px",
    marginBottom: "15px",
    color: "#333",
  },
  button: {
    backgroundColor: "#1877f2",
    color: "#fff",
    border: "none",
    padding: "10px 16px",
    borderRadius: "6px",
    cursor: "pointer",
    marginBottom: "15px",
  },
  commentSection: {
    marginTop: "15px",
    paddingTop: "15px",
    borderTop: "1px solid #eee",
  },
  commentHeading: {
    marginBottom: "10px",
  },
  commentBox: {
    backgroundColor: "#f5f6f7",
    padding: "10px",
    borderRadius: "8px",
    marginBottom: "10px",
  },
  commentText: {
    margin: "5px 0 0 0",
  },
  inputSection: {
    marginTop: "15px",
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },
  input: {
    flex: "1",
    minWidth: "220px",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  submitButton: {
    backgroundColor: "green",
    color: "white",
    border: "none",
    padding: "10px 16px",
    borderRadius: "6px",
    cursor: "pointer",
  },
}; 