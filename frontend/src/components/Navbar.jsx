export default function Navbar({ user, logout }) {
  return (
    <div className="navbar">
      <h2>University System</h2>

      <div>
        <span className="badge">{user.role}</span>
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}