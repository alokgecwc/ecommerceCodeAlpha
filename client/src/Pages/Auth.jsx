
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
function Auth() {
  useEffect(() => {
  const token = localStorage.getItem("token");

  if (token) {
    navigate("/");
  }
}, []);

  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] =
    useState(false);

  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {

      const url = isLogin
        ? "http://localhost:5000/api/auth/login"
        : "http://localhost:5000/api/auth/register";

      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (isLogin) {

        if (data.token) {

          localStorage.setItem(
            "token",
            data.token
          );

          setMessage(
            "Login Successful"
          );

          setTimeout(() => {
            navigate("/");
          }, 1000);

        } else {

          setMessage(
            data.message ||
            "Login Failed"
          );

        }

      } else {

        setMessage(
          "Registration Successful. Please Login."
        );

        setIsLogin(true);

        setFormData({
          name: "",
          email: "",
          password: "",
        });

      }

    } catch (error) {

      setMessage(
        "Something went wrong"
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-600 to-indigo-700 p-4">

      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8">

        <div className="text-center mb-6">

          <h1 className="text-3xl font-bold">
            {isLogin
              ? "Welcome Back"
              : "Create Account"}
          </h1>

          <p className="text-gray-500 mt-2">
            {isLogin
              ? "Login to continue"
              : "Register a new account"}
          </p>

        </div>

        {message && (
          <div className="mb-4 p-3 rounded bg-blue-100 text-blue-700">
            {message}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          {!isLogin && (
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <div className="relative">

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
              className="absolute right-3 top-3 text-sm text-gray-500"
            >
              {showPassword
                ? "Hide"
                : "Show"}
            </button>

          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg font-semibold transition"
          >
            {loading
              ? "Please Wait..."
              : isLogin
              ? "Login"
              : "Register"}
          </button>

        </form>

        <div className="text-center mt-6">

          <button
            onClick={() =>
              setIsLogin(!isLogin)
            }
            className="text-blue-600 hover:underline"
          >
            {isLogin
              ? "Don't have an account? Register"
              : "Already have an account? Login"}
          </button>

        </div>

      </div>

    </div>
  );
}

export default Auth;

