import React from "react";
import {
  Container,
  Form,
  Title,
  Input,
  Button,
  LinkText
} from "./login-style";

const Login = ({ switchPage }) => (
  <Container>
    <Form>
      <Title>Login</Title>
      <Input type="email" placeholder="Email" />
      <Input type="password" placeholder="Password" />
      <Button>Login</Button>
      <LinkText onClick={() => switchPage("register")}>
        Don't have an account? Register
      </LinkText>
    </Form>
  </Container>
);

export default Login;
