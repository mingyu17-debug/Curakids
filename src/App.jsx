import { useState } from "react";

function App() {
  const [videos, setVideos] = useState([]);
  const [title, setTitle] = useState("");
  const [link, setLink] = useState("");
  const [rating, setRating] = useState("Calm");

  const addVideo = () => {
    if (!title || !link) return;

    const newVideo = { title, link, rating };
    setVideos([...videos, newVideo]);

    setTitle("");
    setLink("");
    setRating("Calm");
  };

  return (
    <div className="min-h-screen bg-blue-50 p-6">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">
        CuraKids Dashboard
      </h1>

      {/* Form */}
      <div className="bg-white p-4 rounded-xl shadow-md mb-6">
        <input
          type="text"
          placeholder="Video Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 w-full mb-2 rounded"
        />

        <input
          type="text"
          placeholder="YouTube Link"
          value={link}
          onChange={(e) => setLink(e.target.value)}
          className="border p-2 w-full mb-2 rounded"
        />

        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className="border p-2 w-full mb-2 rounded"
        >
          <option>Calm</option>
          <option>Balanced</option>
          <option>High</option>
        </select>

        <button
          onClick={addVideo}
          className="bg-blue-600 text-white px-4 py-2 rounded w-full"
        >
          Add Video
        </button>
      </div>

      {/* Video List */}
      <div className="grid gap-4">
        {videos.map((video, index) => (
          <div key={index} className="bg-white p-4 rounded-xl shadow">
            <h2 className="font-bold">{video.title}</h2>
            <p className="text-sm text-gray-500">{video.link}</p>
            <span className="text-xs bg-blue-100 px-2 py-1 rounded">
              {video.rating}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;