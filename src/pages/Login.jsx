import React, { useState } from "react";
import { 
  Form, Button, Container, Alert, 
  Row, Col, InputGroup, Spinner 
} from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Eye, EyeSlash } from "react-bootstrap-icons";
import "../statics/Login.css";

const API_URL = "http://localhost:9999/users";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [remember, setRemember] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!email || !password) {
      setError("Vui lòng nhập đầy đủ email và mật khẩu!");
      setLoading(false);
      return;
    }

    await new Promise((resolve) => setTimeout(resolve, 500));

    try {
      const res = await axios.get(`${API_URL}?email=${email}&password=${password}`);
      if (res.data.length > 0) {
        const userData = res.data[0];

        if (remember) {
          localStorage.setItem("isLoggedIn", "true");
          localStorage.setItem("user", JSON.stringify(userData));
        } else {
          sessionStorage.setItem("isLoggedIn", "true");
          sessionStorage.setItem("user", JSON.stringify(userData));
        }

        navigate("/");
      } else {
        setError("Sai email hoặc mật khẩu!");
      }
    } catch (err) {
      setError("Không thể kết nối đến server. Vui lòng thử lại sau!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container fluid className="p-0">
      <Row className="g-0 vh-100">
        <Col
          xs={12}
          className="d-flex align-items-center justify-content-center"
          style={{ background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)" }}
        >
          <div className="login-form-container bg-white rounded-4 shadow-lg p-4">
            <div className="text-center mb-5">
              <h1 className="fw-bold">YourBrand</h1>
              <p className="text-muted">Chào mừng trở lại! Vui lòng đăng nhập.</p>
            </div>

            {error && <Alert variant="danger">{error}</Alert>}

            <Form onSubmit={handleLogin}>
              <Form.Group className="mb-3" controlId="email">
                <Form.Label>Địa chỉ Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Nhập email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="password">
                <Form.Label>Mật khẩu</Form.Label>
                <InputGroup>
                  <Form.Control
                    type={showPassword ? "text" : "password"}
                    placeholder="Nhập mật khẩu"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={loading}
                  />
                  <Button
                    variant="outline-secondary"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeSlash /> : <Eye />}
                  </Button>
                </InputGroup>
              </Form.Group>

              <div className="mb-4">
                <Form.Check
                  type="checkbox"
                  label="Ghi nhớ đăng nhập"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
              </div>

              <Button
                variant="primary"
                type="submit"
                className="w-100 mb-3"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Spinner
                      as="span"
                      animation="border"
                      size="sm"
                      role="status"
                      aria-hidden="true"
                    />
                    <span className="ms-2">Đang xử lý...</span>
                  </>
                ) : (
                  "Đăng nhập"
                )}
              </Button>

              <p className="text-center mt-3 mb-0">
                Chưa có tài khoản? <Link to="/register">Đăng ký ngay</Link>
              </p>
            </Form>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default Login;
