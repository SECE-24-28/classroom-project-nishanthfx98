import React from "react";
import styled from "styled-components";

const Container = styled.div`
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f4f4f4;
`;


const Form = styled.div`
  width: 350px;
  padding: 30px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 0 10px rgba(0,0,0,0.1);
`;

const Title = styled.h2`
  text-align: center;
  margin-bottom: 20px;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px;
  margin: 10px 0;
  border: 1px solid #aaa;
  border-radius: 5px;
`;

const Button = styled.button`
  width: 100%;
  padding: 12px;
  background: #28a745;
  border: none;
  color: white;
  border-radius: 5px;
  cursor: pointer;
  &:hover {
    background: #1e7e34;
  }
`;

const LinkText = styled.p`
  text-align: center;
  font-size: 14px;
  margin-top: 15px;
  cursor: pointer;
  color: #007bff;
`;

const Register = ({ switchPage }) => (
  <Container>
    <Form>
      <Title>Register</Title>
      <Input type="email" placeholder="Email" />
      <Input type="password" placeholder="Password" />
      <Button>Register</Button>
      <LinkText onClick={() => switchPage("login")}>
        Already have an account? Login
      </LinkText>
    </Form>
  </Container>
);

export default Register;
