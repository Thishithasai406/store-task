function Dashboard({ user }) {
  if (!user) {
    return (
      <section className="info-card">
        <h2>Dashboard</h2>
        <p>Please login to view your dashboard.</p>
      </section>
    );
  }

  return (
    <section className="info-card">
      <h2>Dashboard</h2>
      <p>Welcome back, <strong>{user.username}</strong>!</p>
      <p>Your session is active and ready for product browsing.</p>
    </section>
  );
}

export default Dashboard;
