import styled from "styled-components";

export const ExcellenceStyle = styled.div`
  body {
    font-family: Work Sans, normal, sans-serif;
  }
    .element{
    flex-direction: column;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem;
    max-width: 1400px;
    margin:  auto;
    }
  .symbol-title {
    text-align: center;
    font-weight: 600;
    font-family: "Work Sans", sans-serif;
    font-size: 48px;

  }

  .symbol-para {
    max-width: 900px;
    font-size: 20px;
    font-weight: 500;
    font-family: "Work Sans", sans-serif;
    text-align: center;
    margin: 0 auto;
    color: rgb(86, 102, 131);
    line-height: 1.8;
  }
  .vision-title {
    border-left: 4px solid rgb(243, 176, 79);
    color: rgb(243, 176, 79);
    padding-left: 0.5rem;
    font-size: 32px;
    font-weight: 600;
    font-family: "Work Sans", sans-serif;
  }
  .vision-para {
    font-size: 18px;
    font-weight: 500;
    line-height: 1.8;
    font-family: "Work Sans", sans-serif;
    color: rgb(86, 102, 131);
  }

  .mission-title {
    color: rgb(0, 189, 235);
    border-left: 4px solid rgb(0, 189, 235);
    padding-left: 0.5rem;
    font-size: 32px;
    font-weight: 600;
    font-family: "Work Sans", sans-serif;
  }
  .mission-para {
    font-size: 18px;
    font-weight: 500;
    line-height: 1.8;
    font-family: "Work Sans", sans-serif;
    color: rgb(86, 102, 131);
  }

  .vision-mission-element {
    display: flex;
    gap: 2rem;
    max-width: 1580px;
    width: 95%;
    margin: 0px auto;
  }
  @media (max-width: 768px) {
    .vision-mission-element {
      display: flex;
      margin: 0 auto;
      flex-direction: column;
    }
  }

  .divider {
    width: 0.5rem;
    background-color: rgb(221, 221, 221);
  }
  @media (max-width: 768px) {
    .divider {
      width: 100%;
      height: 4px;
      background-color: rgb(221, 221, 221);
    }
  }
`;
