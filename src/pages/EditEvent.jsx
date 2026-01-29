import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    image: null
  });

  useEffect(() => {
    API.get(`/events/${id}`)
      .then(res => {
        setForm({
          title: res.data.title,
          description: res.data.description,
          date: res.data.date.slice(0, 10),
          location: res.data.location,
          image: null
        });
      })
      .catch(err => console.log(err));
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setForm({ ...form, image: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("description", form.description);
    formData.append("date", form.date);
    formData.append("location", form.location);
    if (form.image) formData.append("image", form.image);

    try {
      await API.put(`/events/${id}`, formData);
      alert("Event updated");
      navigate("/events");
    } catch (err) {
      alert("Update failed");
    }
  };

  return (
    <div>
      <h2>Edit Event</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
          required
        />

        <input type="file" onChange={handleFileChange} />

        <button type="submit">Update Event</button>
      </form>
    </div>
  );
}

export default EditEvent;