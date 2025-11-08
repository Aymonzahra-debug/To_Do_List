import { useEffect, useState } from "react";
import api from "../api";

const HomePage = () => {
  const [data, setData] = useState([]);
  useEffect(()=>{
    const fetchData = async()=>{
      try{
        const res = await api.get("/to-do/")
        const data = res.data;
        setData(data);
      }
      catch(error){
        console.log(`Error: ${error}`);
      }

    }
    fetchData();
  },[])
  return <div>{data.title}</div>;
};

export default HomePage;
