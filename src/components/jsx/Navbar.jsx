import "../scss/Navbar.scss";

const Navbar = () => {
  return (
    <div className="navbar-component">
      <div className="logo">
        <h2>DevDetective</h2>
      </div>
      <div className="mode">
        <div className="text">dark</div>
        <div className="icon">
          <i className="ri-moon-fill"></i>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
