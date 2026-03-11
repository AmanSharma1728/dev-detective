import "../scss/Navbar.scss";

const Navbar = ({ isDark, setDark }) => {
  return (
    <div className="navbar-component">
      <div className="logo">
        <h2>DevDetective</h2>
      </div>
      <div className="mode" onClick={() => setDark(!isDark)}>
        <div className="text">{`${isDark ? "light" : "dark"}`}</div>
        <div className="icon">
          {isDark && <i className="ri-sun-fill"></i>}
          {!isDark && <i className="ri-moon-fill"></i>}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
