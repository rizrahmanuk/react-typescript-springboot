import React, {HTMLAttributes, useReducer} from 'react';
import './App.css';
import {JSX} from 'react/jsx-runtime';
import AuthProvider from "./provider/authProvider";
import Routes from "./routes";
import  { useNavigate } from 'react-router-dom'

function App() {
    return (
        <AuthProvider>
            <Routes />
        </AuthProvider>
    );
}

export default App;












