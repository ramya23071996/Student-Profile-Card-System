import React from 'react';

const UserProfileCard = ({ name, photo, bio, skills }) => (
  <div className="profile-card">
    <img src={photo} alt={`${name}'s profile`} className="profile-photo" />
    <h2>{name}</h2>
    <p>{bio}</p>
    <h4>Skills:</h4>
    <ul>
      {skills.map((skill, i) => <li key={i}>{skill}</li>)}
    </ul>
  </div>
);

export default UserProfileCard;