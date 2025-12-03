import React from "react";
import {
  Container,
  Form,
  Title,
  Input,
  Button,
  LinkText
} from "./Register.styles";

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
