import React, { useState } from "react";
import { Navigate } from "react-router-dom";
import { Alert, Button } from "react-bootstrap";
import { useUserAuth } from "../context/UserAuthContext";
import { FaFacebook } from "react-icons/fa";

const Login = () => {
  const [error, setError] = useState("");
  const { user, loading, googleSignIn, facebookSignIn } = useUserAuth();

  if (loading) {
    return <div className="p-4 text-center">Loading...</div>;
  }

  if (user) {
    return <Navigate to="/home" replace />;
  }

  const handleGoogleSignIn = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await googleSignIn();
    } catch (err) {
        setError(err.message);
      }
    }
  

  const handleFacebookSignin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await facebookSignIn();
    } catch (err) {
        setError(err.message);
      }
    }

  return (
    <>
      <div className="p-4 box">
        <h2 className="mb-3">Firebase Auth Login</h2>
        {error && <Alert variant="danger">{error}</Alert>}
        <hr />
        <div>
          <Button
            variant="light"
            className="w-100 border d-flex align-items-center justify-content-center gap-2"
            onClick={handleGoogleSignIn}
          >
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt=""
              width={18}
              height={18}
            />
            Sign in with Google
          </Button>
        </div>
        <br />
        <div>
          <button
            type="button"
            className="f-btn"
            onClick={handleFacebookSignin}
          >
            <span className="fb-logo">
              <FaFacebook />
            </span>
            Sign In With Facebook
          </button>
        </div>
      </div>
    </>
  );
};

export default Login;
