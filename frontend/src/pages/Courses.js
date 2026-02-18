import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Courses(){
  const [courses, setCourses] = useState([]);

  useEffect(()=>{
    axios.get('http://localhost:5000/api/courses')
    .then(res=> setCourses(res.data));
  },[]);

  return (
    <div>
      <h2>Courses</h2>
      {courses.map(c=>(
        <div key={c._id}>
          <h3>{c.title}</h3>
          <p>{c.description}</p>
        </div>
      ))}
    </div>
  );
}