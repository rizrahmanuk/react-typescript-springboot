import React, { useState } from 'react';
import './App.css';
import axios from "axios";

import {useAuth} from "./axios-utilities/security/JWTAuthentication";
import {Navigate, useNavigate} from "react-router-dom";
import {replace} from "react-router-redux";

function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const navigate = useNavigate();
    const handleLogin = () => {

        // Simulated login validation
            setError('');

                axios.get("http://localhost:8080/auth/login", {
                    auth: {
                        username: username,
                        password: password
                    },headers:{"Access-Control-Allow-Origin": "http://localhost:3000"}
                }).then(res => {
                    if (res.status === 200) {
                        localStorage.setItem("token", res.data);
                        localStorage.setItem("username", username);
                        navigate("/home", {replace: true});
                    }
                });
            };



    return (
        <div className="login-page">
            <h1>Login 1</h1>
            <div className="form-group">
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
            </div>
            <div className="form-group">
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>
            {error && <p className="error">{error}</p>}
            <button onClick={handleLogin}>Login</button>
        </div>
    );
}

export default LoginPage;