import { RequestHandler } from "express";

interface AuthRequest {
  email?: string;
  password?: string;
  fullName?: string;
}

interface AuthResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: {
    id: string;
    email: string;
    fullName: string;
  };
  error?: string;
}

export const handleLogin: RequestHandler<
  unknown,
  AuthResponse,
  AuthRequest
> = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required",
      error: "MISSING_CREDENTIALS",
    });
  }

  // TODO: Implement actual authentication with bcrypt and database
  // For now, return a mock token
  const mockToken = Buffer.from(email).toString("base64");

  res.status(200).json({
    success: true,
    message: "Login successful",
    token: mockToken,
    user: {
      id: "user_123",
      email,
      fullName: email.split("@")[0],
    },
  });
};

export const handleSignup: RequestHandler<
  unknown,
  AuthResponse,
  AuthRequest
> = (req, res) => {
  const { email, password, fullName } = req.body;

  if (!email || !password || !fullName) {
    return res.status(400).json({
      success: false,
      message: "Email, password, and full name are required",
      error: "MISSING_FIELDS",
    });
  }

  if (password.length < 8) {
    return res.status(400).json({
      success: false,
      message: "Password must be at least 8 characters",
      error: "WEAK_PASSWORD",
    });
  }

  // TODO: Implement actual user creation with bcrypt encryption and database storage
  // For now, return a mock token
  const mockToken = Buffer.from(email).toString("base64");

  res.status(201).json({
    success: true,
    message: "Account created successfully",
    token: mockToken,
    user: {
      id: "user_" + Date.now(),
      email,
      fullName,
    },
  });
};
