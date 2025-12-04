import React from "react";
import { PositionStyle } from "./position-style";
const PositionComponent = () => {
    return(
        <PositionStyle>
            <div className="element"></div>
            <div className="elementone"></div>
            <div className="elementone"></div>
            <div className="elementone"></div>
            <div className="elementone"></div>
            <div className="square">
                <div className="square_element"></div>
            </div>
        </PositionStyle>
    );
};
export default PositionComponent;