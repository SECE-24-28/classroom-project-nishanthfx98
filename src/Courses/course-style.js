import styled from "styled-components";

export const CourseStyle = styled.div`
  .course-title {
    font-weight: 600;
    font-size: 30px;
    text-align: center;
    font-family: Work Sans, normal, sans-serif;
  }
  .course-para {
    font-size: 18px;
    text-align: center;
    font-family: "Work Sans", sans-serif;
    font-weight: 500;
    color: rgb(86, 102, 131);
    max-width: 700px;
  }
  .top-part {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    // height:1000px;
  }

  .aptitude,
  .technical,
  .mern {
    border: 1px solid rgb(221, 221, 221);
    padding: 0.5rem;
    border-radius: 10px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 0.8rem;
    position: relative;
  }
  .parent {
    display: flex;
  }
  .courseName {
    font-family: "Work Sans", sans-serif;
    font-size: 1.125rem;
    font-weight: 600;
    display: inline-block;
    width: 100%;
  }
    .details{
    font-family: poppins-regular;
    }
`;
