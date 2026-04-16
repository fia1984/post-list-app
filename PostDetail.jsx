import { useEffect, useState } from "react";

export default function PostComments({ postId }) {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
      .then((res) => res.json())
      .then((data) => setComments(data))
      .catch((err) => console.log(err));
  }, [postId]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!newComment.trim()) return;

    const commentToAdd = {
      id: Date.now(),
      name: "You",
      body: newComment,
    };

    setComments((prevComments) => [...prevComments, commentToAdd]);
    setNewComment("");
  };

  return (
    <div>
      <h3>Comments</h3>

      {comments.map((comment) => (
        <div
          key={comment.id}
          style={{
            backgroundColor: "#eee",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "12px",
          }}
        >
          <h4>{comment.name}</h4>
          <p>{comment.body}</p>
        </div>
      ))}

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", gap: "20px", marginTop: "20px" }}
      >
        <input
          type="text"
          placeholder="Write a comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          style={{
            flex: 1,
            padding: "18px",
            border: "2px solid green",
            borderRadius: "12px",
            fontSize: "20px",
          }}
        />

        <button
          type="submit"
          style={{
            padding: "18px 24px",
            backgroundColor: "green",
            color: "white",
            border: "none",
            borderRadius: "12px",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          Submit Comment
        </button>
      </form>
    </div>
  );
}