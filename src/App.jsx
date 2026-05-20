import { Container, Row, Col } from "react-bootstrap";
import { Routes, Route } from "react-router-dom";

import Home from "./components/Home";
import Login from "./components/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/navbar";

function App() {
  return (
    <>
      <Container style={{ width: "400px" }}>
        <Row>
          <Col>
            <Routes>
              <Route
                path="/home"
                element={
                  <ProtectedRoute>
                    <Home />
                  </ProtectedRoute>
                }
              />
              <Route path="/" element={<Login />} />
            </Routes>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default App;
