import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import { ACCESS_TOKEN, REFRESH_TOKEN } from "../constants";
import Spinner from "./Spinner";

const Form = ({ route, method }) => {
  const nav = useNavigate();
  const [userData, setUserData] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  

  const onSubmit = async (e) => {
    setLoading(true);
    e.preventDefault();
    try {
      const res = await api.post(route, {
        username: userData.username,
        password: userData.password,
      });
      if (method === "login") {
        localStorage.setItem(ACCESS_TOKEN, res.data.access);
        localStorage.setItem(REFRESH_TOKEN, res.data.refresh);
        nav("/");
      } else nav("/login");
    } catch (error) {
      alert(`Error Occured: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setUserData((prev) => {
      const old = { ...prev };
      const val = type === "checkbox" ? checked : value;
      old[name] = val;
      return old;
    });
  };
  const formName = method === "login" ? "Login" : "Register";
  const linkName = method !== "login" ? "Login" : "Register";
  return (
    <>
      {loading ? (
        <Spinner loading={loading} />
      ) : (
        <form
          className="w-[40rem] shadow-md shadow-red-500 bg-white border-[0.05rem] border-solid border-black rounded-lg p-10 text-center items-center justify-center"
          onSubmit={onSubmit}
        >
          <div>
            <h1 className="p-5 text-3xl font-bold text-center mb-5">
              {formName}
            </h1>
            <label className="font-bold">Username</label>
            <br />
            <input
              type="text"
              name="username"
              placeholder="Dein Nutzername hier"
              value={userData.username}
              onChange={onChange}
              className="border-solid mb-5 border-[0.05rem] border-black p-2 rounded-md"
            />
            <br />
            <label className="font-bold">Password</label>
            <br />
            <input
              type="password"
              name="password"
              placeholder="Stark Password Eingeben"
              value={userData.password}
              onChange={onChange}
              className="border-solid border-[0.05rem] border-black p-2 rounded-md"
            />
          </div>
          <div className="text-center">
            <button
              className="bg-blue-500 hover:bg-black p-3 text-white mt-5 rounded-lg font-bold text-2xl "
              type="submit"
            >
              Submit
            </button>
          </div>
          <p className="mt-3">
            {method === "login" ? "New to our website? " : "Already a member? "}
            <Link
              to={`${method === "login" ? "/register" : "/login"}`}
              className="text-blue-500"
            >
              {linkName}
            </Link>
          </p>
        </form>
      )}
    </>
  );
};

export default Form;
