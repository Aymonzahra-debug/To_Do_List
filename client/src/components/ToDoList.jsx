import axios from "axios";
import { useState, useContext, useEffect } from "react";
import { BaseUrlContext } from "../App";

const listCSS =
  "flex bg-white  shadow-md shadow-red-200 mt-5 w-[40rem] p-5 border-solid border-[0.05rem] border-black rounded-lg";

const ToDoList = () => {
  const baseUrl = useContext(BaseUrlContext);
  const [listData, setListData] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${baseUrl}`);
        setListData(response.data);
        console.log(listData);
      } catch (error) {
        console.log(`Error Occurred: ${error}`);
      }
    };
    fetchData();
  }, []);
  return (
    <div>
      {listData.map((task, index) => (
        <div
          className={task.isDone ? `${listCSS} + line-through` : `${listCSS}`}
          key={index}
        >
          <h1 className="font-bold">{task.title}</h1>
          <div className="border-l border-black"></div>

          <p className="text-blue-500">{task.description}</p>
        </div>
      ))}
    </div>
  );
};

export default ToDoList;
