import React from "react";
import { CourseStyle } from "./course-style";

const CourseComponent = () => {
  return (
    <CourseStyle>
      <div className="course">
        <div className="top-part">
        <div className="course-title">
          <h1>Our Courses</h1>
        </div>
        <div className="course-para">
          <p>
            Explore a wide range of curated courses for every learner.Structured to enhance knowledge, skills, and career growth.
          </p>
        </div>
        </div>
        <div className="parent">
          <div className="aptitude">
            <div className="courseName">
              <p>Aptitude Complete Preparation</p>
            </div>
            <span className="details">
              <p>Recommended: Final year students</p>
              <p>Duration: 1 Year</p>
              </span>
            <div>Rs.12,000 </div>
            <div>
              <button>Buy Now</button> <button>Know More</button>
            </div>
          </div>
          <div className="technical">
            <div className="courseName">
              <p>Technical Complete Peparation</p>
            </div>
            <span className="details">
              <p>Recommended: Final year students</p>
              <p>Duration: 1 Year</p>
              </span>
            <div>Rs.12,000</div>
            <div>
              <button>Buy Now</button> <button>Know More</button>
            </div>
          </div>
          <div className="mern">
            <div className="courseName">
              <p>MERN Fullstack</p>
            </div>
            <span className="details">
              <p>Recommended: Final year students</p>
              <p>Duration: 1 Year</p>
              </span>
            <div>Rs.29,999</div>
            <div>
              <button>Buy Now</button> <button>Know More</button>
            </div>
          </div>
        </div>
      </div>
    </CourseStyle>
  );
};
export default CourseComponent;
