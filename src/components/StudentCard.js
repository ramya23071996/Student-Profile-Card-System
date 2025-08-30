import React from 'react';
import './StudentCard.css'; // Optional styling

const StudentCard = ({ name, age, course, isGraduated, skills, photo }) => {
  return (
    <div className="student-card">
      <img src={photo} alt={`${name}'s profile`} className="student-photo" />
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Course: {course}</p>
      <p>Status: {isGraduated ? '🎓 Graduated' : '❌ Still Studying'}</p>
      <h4>Skills:</h4>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
};

export default StudentCard;