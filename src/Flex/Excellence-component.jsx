import React from "react";
import { ExcellenceStyle } from "./excellence-style";

const ExcellenceComponent = () =>{
    return (
        <ExcellenceStyle>
            <div className="element">
            <div className="symbol-element">
                <h2 className="symbol-title">A Symbol of Excellence in Placement Training</h2>
                <p className="symbol-para">Aptitude Guru Hem was born from the aspiration to create a learning environment that inspires greatness. Our founder, driven by personal experiences and a desire to make a difference, established the company with a mission to empower students with the right skills and mindset for success.</p>
            </div>
            <div className="vision-mission-element">
            <div className="vision">
                <h2 className="vision-title">Our Vision</h2>
                <p className="vision-para">Our vision is to empower individuals from diverse backgrounds to become accomplished professionals. At Aptitude Guru Hem, we believe that knowledge has the power to transcend boundaries.</p>
            </div>
            <div className="divider"></div>
            <div className="mission">
                <h2 className="mission-title">Our Mission</h2>
                <p className="mission-para">Our mission is to revolutionize education by providing comprehensive training in aptitude, coding, and web/mobile development. We foster a culture of inclusivity and personal growth.</p>
            </div>
            </div>
            </div>
        </ExcellenceStyle>
    );
};
export default ExcellenceComponent;