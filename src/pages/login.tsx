import { useLocation, useNavigate } from "react-router-dom";
import { styled } from "@mui/material/styles";
import { Box, Typography, TextField, Button } from "@mui/material";
import { useState } from "react";
import { loginUser } from "../store/authSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";

const LoginContainer = styled(Box)(({ theme }) => ({
  height: "100vh",
  display: "flex",
  overflow: "hidden",
}));

const LeftSection = styled(Box)(({ theme }) => ({
  flex: "0 0 30%",
  backgroundColor: "#f5f5f5",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: theme.spacing(6),
}));

const RightSection = styled(Box)(({ theme }) => ({
  flex: "0 0 70%",
  backgroundImage: `url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
}));

const LoginForm = styled(Box)(({ theme }) => ({
  width: "100%",
  maxWidth: 400,
}));

const LoginButton = styled(Button)(({ theme }) => ({
  marginTop: theme.spacing(2),
  padding: theme.spacing(1.5),
  borderRadius: theme.spacing(1),
  textTransform: "none",
  fontSize: "16px",
  fontWeight: 600,
}));

export default function Login() {
  const log = useLocation();
  const navigate = useNavigate();
  const auth = useAppSelector((s) => s.auth);
  const token = useAppSelector((s) => s.auth.token);
  const dispatch = useAppDispatch();
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  if (token && auth) {
    navigate(`${log.state.from.pathname}`);
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // const result = await dispatch(loginUser(formData)).unwrap();
      auth.accessToken = "1234567890";
      console.log("Login successful:", auth.accessToken);
      navigate(`${log.state.from.pathname}`);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };
  return (
    <LoginContainer>
      <LeftSection>
        <LoginForm>
          <Typography
            variant="h4"
            component="h1"
            gutterBottom
            sx={{
              textAlign: "center",
              fontWeight: 700,
              color: "#333",
              mb: 3,
            }}
          >
            Đăng nhập
          </Typography>

          <Typography
            variant="body1"
            sx={{
              textAlign: "center",
              color: "#666",
              mb: 4,
            }}
          >
            Chào mừng bạn quay trở lại
          </Typography>

          <Box component="form" onSubmit={handleLogin}>
            <TextField
              fullWidth
              label="Tên đăng nhập"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              margin="normal"
              variant="outlined"
              sx={{ mb: 2 }}
              required
            />

            <TextField
              fullWidth
              label="Mật khẩu"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleInputChange}
              margin="normal"
              variant="outlined"
              sx={{ mb: 2 }}
              required
            />

            <LoginButton
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              size="large"
              disabled={auth.isLoading}
            >
              {auth.isLoading ? "Đang đăng nhập..." : "Đăng nhập"}
            </LoginButton>
          </Box>

          {auth.error && (
            <Typography
              variant="body2"
              sx={{
                textAlign: "center",
                mt: 2,
                color: "error.main",
                backgroundColor: "error.light",
                padding: 1,
                borderRadius: 1,
              }}
            >
              {auth.error}
            </Typography>
          )}

          <Typography
            variant="body2"
            sx={{
              textAlign: "center",
              mt: 3,
              color: "#999",
            }}
          >
            Quên mật khẩu?{" "}
            <Button variant="text" size="small">
              Khôi phục
            </Button>
          </Typography>
        </LoginForm>
      </LeftSection>

      {/* Phần phải - Hình ảnh landscape */}
      <RightSection />
    </LoginContainer>
  );
}
