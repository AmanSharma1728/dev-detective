import Details from "./components/jsx/Details";
import Navbar from "./components/jsx/Navbar";
import Search from "./components/jsx/Search";
import "./App.scss";
import axios from "axios";
import { useState, useEffect } from "react";

const App = () => {
  const [userData, setUserData] = useState(null);
  const [isDark, setDark] = useState(false);

  const submitHandler = async ({ username }) => {
    const data = await axios.get(`https://api.github.com/users/${username}`);
    setUserData({ ...data });
  };

  useEffect(() => {
    if (isDark) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [isDark]);

  return (
    <div className="app-content">
      <Navbar setDark={setDark} isDark={isDark} />

      <div className="search-details">
        <Search submitHandler={submitHandler} isDark={isDark} />
        <Details userData={userData} isDark={isDark} />
      </div>
    </div>
  );
};

export default App;
