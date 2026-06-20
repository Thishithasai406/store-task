import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { logoutUser } from '../services/api';

function Logout({ onLogout }) {
  const navigate = useNavigate();

  useEffect(() => {
    const doLogout = async () => {
      try {
        await logoutUser();
      } catch {
        // ignore errors when logging out
      }
      onLogout();
      navigate('/');
    };

    doLogout();
  }, [navigate, onLogout]);

  return (
    <section className="info-card">
      <h2>Logging out</h2>
      <p>Please wait while we sign you out.</p>
    </section>
  );
}

export default Logout;
