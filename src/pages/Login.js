import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Page = styled.div`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #020617;
`;

const Container = styled.div`
  width: 360px;
  padding: 40px;
  background: #0f172a;
  border-radius: 10px;
  box-shadow: 0 0 20px rgba(0,0,0,0.6);
  color: white;
`;

const Title = styled.h2`
  text-align: center;
  margin-bottom: 25px;
`;

const InputGroup = styled.div`
  position: relative;
  margin-bottom: 20px;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px;
  background: #020617;
  border: 1px solid #334155;
  color: white;
  border-radius: 5px;
  outline: none;

  &:focus {
    border-color: #22c55e;
  }
`;

const EyeButton = styled.span`
  position: absolute;
  right: 10px;
  top: 10px;
  cursor: pointer;
  color: #94a3b8;
  font-size: 18px;

  &:hover {
    color: white;
  }
`;

const Button = styled.button`
  width: 100%;
  padding: 10px;
  background: #22c55e;
  border: none;
  color: white;
  border-radius: 5px;
  cursor: pointer;
  font-weight: bold;
  transition: 0.3s;

  &:hover {
    background: #16a34a;
  }
`;

export default function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  

  const DEMO_USER = {
      username: "admin",
      password: "admin123",
    };

    const handleLogin = () => {
      if (
        username === DEMO_USER.username &&
        password === DEMO_USER.password
      ) {
        localStorage.setItem("isLoggedIn", "true");
        navigate("/mobiles");
      } else {
        alert("Invalid Username or Password");
      }
    };

  return (
    <Page>
      <Container>
        <Title>Login</Title>

        {/* Username */}
        <InputGroup>
          <Input
            type="text"
            placeholder="Username"
            autoComplete="off"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </InputGroup>

        {/* Password */}
        <InputGroup>
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            autoComplete="off"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <EyeButton onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </EyeButton>
        </InputGroup>

        <Button onClick={handleLogin}>Login</Button>
      </Container>
    </Page>
  );
}