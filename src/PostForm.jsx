import { useState } from "react";

function PostForm() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title,
          body: body,
          userId: 1,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit post");
      }

      await response.json();

      setSuccessMessage("Post submitted successfully");
      setTitle("");
      setBody("");
    } catch (error) {
      setErrorMessage("Error submitting post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Create New Post</h1>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <label>Title</label>
          <br />
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter post title"
            style={{ width: "300px", padding: "8px" }}
            required
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Body</label>
          <br />
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Enter post body"
            rows="5"
            style={{ width: "300px", padding: "8px" }}
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          Submit Post
        </button>
      </form>

      {loading && <p>Submitting...</p>}
      {successMessage && <p>{successMessage}</p>}
      {errorMessage && <p>{errorMessage}</p>}
    </div>
  );
}

export default PostForm;