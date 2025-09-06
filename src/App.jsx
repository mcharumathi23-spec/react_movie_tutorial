import React, { useContext } from "react";
import { Routes, Route, Link } from "react-router-dom";
import "./css/App.css";
import Favorites from "./pages/Favorites";
import Home from "./pages/Home";
import Login from "./pages/Login";
import { MovieProvider } from "./contexts/MovieContext";
import { AuthProvider, AuthContext } from "./contexts/AuthContext";
import NavBar from "./components/NavBar";

function AppContent() {
    const { isLoggedIn } = useContext(AuthContext);

    if (!isLoggedIn) {
        return <Login />;
    }

    return (
        <>
            <NavBar />
            <nav>
                <Link to="/">Home</Link>
                <Link to="/favorites">Favorites</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/favorites" element={<Favorites />} />
            </Routes>
        </>
    );
}

function App() {
    return (
        <AuthProvider>
            <MovieProvider>
                <AppContent />
            </MovieProvider>
        </AuthProvider>
    );
}

export default App;
