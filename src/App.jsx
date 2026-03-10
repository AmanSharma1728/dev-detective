import Details from "./components/jsx/Details";
import Navbar from "./components/jsx/Navbar";
import Search from "./components/jsx/Search";
import "./App.scss";
import axios from "axios";
import { useState } from "react";

const App = () => {
  const [userData, setUserData] = useState(null);

  const submitHandler = async ({ username }) => {
    const data = await axios.get(`https://api.github.com/users/${username}`);
    setUserData({ ...data });
  };

  return (
    <div className="app-content">
      <Navbar />

      <div className="search-details">
        <Search submitHandler={submitHandler} />
        <Details userData={userData} />
      </div>
    </div>
  );
};

export default App;
