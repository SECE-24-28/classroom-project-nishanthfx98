import React from "react";
import { OurPromiseStyle } from "./oru-promise-style";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLaptopCode } from "@fortawesome/free-solid-svg-icons";
import { faMobile } from "@fortawesome/free-solid-svg-icons";
import { faPeopleGroup } from "@fortawesome/free-solid-svg-icons";
import { faRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import { faNetworkWired } from "@fortawesome/free-solid-svg-icons";
import { faShieldHalved } from "@fortawesome/free-solid-svg-icons";

const OurPromiseComponent = () => {
  return (
    <OurPromiseStyle>
      <div className="main">
        <h1>Our Promise</h1>
        <p className="title">
          As part of our high quality service, we'd like to offer something
          extra too.
        </p>
        <br />
        <br />
        <div className="parent">
          <div className="codequality">
            <div className="element_item">
              <FontAwesomeIcon
                icon={faLaptopCode}
                style={{ color: "rgb(68, 178, 179)", fontSize: "30px" }}
              />
              <p className="subtitle">Top Code Quality</p>
            </div>
            <p>
              Our commitment goes beyond mere code - it encompasses providing
              solutions. You receive W3C fully compliant markup, without any
              compromise on quality.
            </p>
          </div>
          <div className="responsive">
            <div className="element_item">
              <FontAwesomeIcon
                icon={faMobile}
                style={{ color: "rgb(239, 175, 75)", fontSize: "30px" }}
              />
              <p className="subtitle">Responsive</p>
            </div>
            <p>
              We understand the value of a positive attitude, timely
              responsiveness, and adaptability. We're dedicated to attentively
              listening and leveraging our utmost capabilities to serve you.
            </p>
          </div>
          <div className="rockstar">
            <div className="element_item">
              <FontAwesomeIcon
                icon={faPeopleGroup}
                style={{ color: "rgb(0, 189, 235)", fontSize: "30px" }}
              />
              <p className="subtitle">Rockstar Team</p>
            </div>
            <p>
              Our expertise is our unique selling proposition. You'll have
              access to an all-star team of experienced professionals fully
              dedicated to serving you, armed with coding skills that are truly
              exceptional.
            </p>
          </div>
          <div className="turnarounds">
            <div className="element_item">
              <FontAwesomeIcon
                icon={faRightFromBracket}
                style={{ color: "rgb(134, 74, 249)", fontSize: "30px" }}
              />
              <p className="subtitle">Fast Turn-arounds</p>
            </div>
            <p>
              The importance of speed is on par with quality for us. We are
              swift, nimble, and capable of providing high-quality code within a
              timeframe that suits your preferences.
            </p>
          </div>
          <div className="lifetimesupport">
            <div className="element_item">
              <FontAwesomeIcon
                icon={faNetworkWired}
                style={{ color: "rgb(252, 41, 71)", fontSize: "30px" }}
              />
              <p className="subtitle">Life-time support</p>
            </div>
            <p>
              Our commitment to code quality is exemplified by our enduring
              support. If any bugs happen to emerge in the future, feel free to
              reach out to us for assistance.
            </p>
          </div>
          <div className="secured-aggrement">
            <div className="element_item">
              <FontAwesomeIcon
                icon={faShieldHalved}
                style={{ color: "rgb(50, 199, 102)", fontSize: "30px" }}
              />
              <p className="subtitle">Secured Agreement</p>
            </div>
            <p>
              The creative work you receive is entirely your own, and we
              unequivocally respect that. We assure you of our commitment and
              readiness to formalize this with a Non-Disclosure Agreement (NDA).
            </p>
          </div>
        </div>
      </div>
    </OurPromiseStyle>
  );
};

export default OurPromiseComponent;
