import { useEffect, useState } from "react";

export default function PostComments({ postId }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch comments");
        }
        return response.json();
      })
      .then((data) => {
        setComments(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Error fetching comments");
        setLoading(false);
      });
  }, [postId]);

  if (loading) {
    return <p>Loading comments...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h3>Comments</h3>

      {comments.map((comment) => (
        <div
          key={comment.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "6px",
          }}
        >
          <p><strong>Name:</strong> {comment.name}</p>
          <p><strong>Email:</strong> {comment.email}</p>
          <p><strong>Comment:</strong> {comment.body}</p>
        </div>
      ))}
    </div>
  );
}