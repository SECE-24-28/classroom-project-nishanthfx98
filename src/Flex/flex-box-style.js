import styled from "styled-components";

export const FlexBoxStyle = styled.div`
  .capsule {
    background-color: rgb(252, 41, 71);
    max-width: 900px;
    margin: 0px auto;
    padding-top: 20px;
    padding-bottom: 20px;
    border: 2px solid red;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 200px;

  }
  .title {
    text-align:center;
    color: white;
    font-family: Work Sans, normal, sans-serif;
  }
  .subtitle {
    color: white;
    max-width:600px;
  }
    @media (max-width: 768px) {
    .capsule {
    border-radius: 10px;
    flex-direction: column;
    gap:1rem;
    padding-left:1rem;

    }
    }
`;
