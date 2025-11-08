import api from "../api";
import { useState } from "react";

const AddPage = () => {
  const [item, setItem] = useState("");
  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setItem((prev) => {
      const old = { ...prev };
      const val = type === "checkbox" ? checked : value;
      old[name] = val;
      return old;
    });
  };
  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      api.post("/api/to-do/", { title, description });
      toast.success("Task Added");
    } catch (e) {
      console.log(e);
      toast.error(`Error Adding Task ${e}`);
    }
  };
  return (
    <form>
      <label>Title</label>
      <input
        type="text"
        name="title"
        id="title"
        value={item.title}
        onChange={onChange}
      />
      <label>Description</label>
      <textarea
        name="description"
        id="description"
        value={item.description}
        onChange={onChange}
      ></textarea>
    </form>
  );
};

export default AddPage;
