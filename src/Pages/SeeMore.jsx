import React from 'react';
import './SeeMore.css';
import Navbar from '../Components/Navbar/Navbar';
import Footer from '../Components/Footer/Footer';

const Courses = () => {
  return (
    <section className="courses" id="courses">
      <Navbar/>
      <div className="container">
        <h2 className="courses-title">Our Academic Programs</h2>
        <p className="courses-subtitle">
          Choose from a wide range of diploma, undergraduate, postgraduate, and professional programs.
        </p>

        <div className="courses-flex">

          {/* Diploma */}
          <div className="course-card">
            <h3>Diploma Programs</h3>
            <ul>
              <li>Diploma in Computer Engineering</li>
              <li>Diploma in Mechanical Engineering</li>
              <li>Diploma in Electrical Engineering</li>
              <li>Diploma in Civil Engineering</li>
            </ul>
          </div>

          {/* Undergraduate */}
          <div className="course-card">
            <h3>Undergraduate (UG)</h3>
            <ul>
              <li>B.Tech - Computer Science</li>
              <li>B.Tech - AI & Data Science</li>
              <li>B.Tech - Electronics & Communication</li>
              <li>B.Tech - Mechanical Engineering</li>
              <li>BBA - Business Administration</li>
              <li>B.Sc - Computer Science</li>
              <li>B.Com - Commerce</li>
            </ul>
          </div>

          {/* Postgraduate */}
          <div className="course-card">
            <h3>Postgraduate (PG)</h3>
            <ul>
              <li>M.Tech - Computer Science</li>
              <li>M.Tech - VLSI Design</li>
              <li>MBA - Finance</li>
              <li>MBA - Marketing</li>
              <li>MBA - HR Management</li>
              <li>M.Sc - Data Science</li>
            </ul>
          </div>

          {/* Professional */}
          <div className="course-card">
            <h3>Professional Courses</h3>
            <ul>
              <li>Full Stack Web Development</li>
              <li>Python with Data Science</li>
              <li>Artificial Intelligence</li>
              <li>Machine Learning</li>
              <li>Cyber Security</li>
              <li>Cloud Computing</li>
            </ul>
          </div>

        </div>
      </div>
      <Footer/>
    </section>
  );
};

export default Courses;
