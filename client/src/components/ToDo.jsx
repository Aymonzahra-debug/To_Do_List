import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../api";

const ToDo = () => {
  const [item, setItem] = useState([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {}, []);
  const getItems = () => {
    setLoading((prev) => !prev);
    api
      .get("/api/to-do/")
      .then((res) => res.data)
      .then((data) => {
        setItem(data);
        console.log(data);
      })
      .catch((error) => alert(error))
      .finally(setLoading((prev) => !prev));
  };
  const deleteItem = (id) => {
    api
      .delete(`/api/to-do/delete/${id}`)
      .then((res) => {
        if (res.status === 204) toast.success("Item deleted successfully");
        else toast.error("Failed to delete item");
      })
      .catch((error) => alert(error));
      getItems();
  };
  return <div></div>;
};

export default ToDo;
