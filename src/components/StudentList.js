import React from 'react';
import StudentCard from './StudentCard';

const students = [
  {
    name: 'Aarav',
    age: 21,
    course: 'Computer Science',
    isGraduated: false,
    skills: ['React', 'Node.js', 'MongoDB'],
    photo: 'https://via.placeholder.com/150'
  },
  {
    name: 'Meera',
    age: 23,
    course: 'Design',
    isGraduated: true,
    skills: ['Figma', 'Illustrator', 'CSS'],
    photo: 'https://via.placeholder.com/150'
  }
];

const StudentList = () => {
  return (
    <div>
      <h1>Student Dashboard</h1>
      <div className="student-list">
        {students.map((student, index) => (
          <StudentCard key={index} {...student} />
        ))}
      </div>
    </div>
  );
};

export default StudentList;