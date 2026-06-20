import { Link } from 'react-router-dom';

function Home({ user }) {
  return (
    <section className="info-card">
      <h2>Home</h2>
      {user ? (
        <>
          <p>Welcome back, <strong>{user.username}</strong>.</p>
          <p>Use the navigation bar to open About or Product pages.</p>
        </>
      ) : (
        <>
          <p>Welcome to the Amazon Task demo app.</p>
          <p>Please login or register to continue.</p>
          <div className="button-row">
            <Link className="link-button" to="/login">
              Login
            </Link>
            <Link className="link-button secondary" to="/register">
              Register
            </Link>
          </div>
        </>
      )}
    </section>
  );
}

export default Home;
