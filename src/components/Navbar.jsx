
function Navbar() {
  return (
    <header className="navbar">
      <div>
        <h3>Welcome to Moneywise</h3>
        <p>Here is your financial overview.</p>
      </div>

      <div className="navbar-right">
        <span className="user-avatar">I</span>
        <span>My Account</span>
      </div>
    </header>
  );
}

export default Navbar;
