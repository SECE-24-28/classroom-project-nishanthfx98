import styled from "styled-components";

export const PositionStyle = styled.div`
  .element {
    background-color: blue;
    width: 100px;
    height: 100px;
    gap: 10px;
    position: relative;
    top: 200px;
  }
  .elementone {
    background-color: red;
    width: 500px;
    height: 500px;
    gap: 10px;
    margin-top: 20px;
  }
  .square {
    width: 1000px;
    height: 1000px;
    background-color: green;
    position: relative;
    left: 1000px;
  }
  .square_element {
    background-color: yellow;
    width: 200px;
    height: 200px;
    position: relative;
    left: 100px;
    top: 150px;
  }
`;
