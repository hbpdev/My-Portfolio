import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';

export default function Callback() {
  const location = useLocation();

  useEffect(() => {
    const code = new URLSearchParams(location.search).get('code');
    if (code) {
      axios.post('http://localhost:3001/api/discord/token', { code })
        .then(res => {
          console.log("✅ User info:", res.data.user);
        })
        .catch(err => {
          console.error("❌ Error fetching token:", err);
        });
    }
  }, [location]);

  return <div className="p-6 text-center">Logging you in with Discord...</div>;
}
