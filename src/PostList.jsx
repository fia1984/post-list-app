import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function PostList() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => setPosts(data.slice(0, 10)))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <h2>All Posts</h2>
      {posts.map((post) => (
        <div
          key={post.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "8px",
          }}
        >
          <h3>{post.title}</h3>
          <p>{post.body}</p>

          <Link to={`/post/${post.id}`} style={{ marginRight: "10px" }}>
            View Post
          </Link>

          <Link to={`/post/${post.id}/comments`}>
            View Comments
          </Link>
        </div>
      ))}
    </div>
  );
}