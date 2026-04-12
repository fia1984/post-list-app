import { useEffect, useState } from "react";
import PostComments from "./PostComments";

export default function PostDetail() {
  const [post, setPost] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts/1")
      .then((response) => response.json())
      .then((data) => setPost(data));
  }, []);

  if (!post) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <h2>Post Detail</h2>
      <p><strong>ID:</strong> {post.id}</p>
      <p><strong>Title:</strong> {post.title}</p>
      <p><strong>Body:</strong> {post.body}</p>

      <PostComments postId={post.id} />
    </div>
  );
}