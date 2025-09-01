import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Profile = () => {
  const [user, setUser] = useState({});

  useEffect(() => {
    const fetchProfile = async () => {
      const { data } = await api.get('/auth/profile'); // With token in headers
      setUser(data);
    };
    fetchProfile();
  }, []);

  return (
    <div>
      <h2>Profile</h2>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <h3>Purchases</h3>
      {/* List purchases */}
      <h3>Favorites</h3>
      {/* List favorites */}
      <h3>Playlists</h3>
      {/* Manage playlists */}
      <h3>Linked Profiles</h3>
      <input placeholder="Spotify URL" />
      {/* Update links */}
    </div>
  );
};

export default Profile;