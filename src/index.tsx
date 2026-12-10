import React from 'react';
import ReactDOM from 'react-dom/client';
import {
    createBrowserRouter,
    RouterProvider,
    Routes, Route,
    BrowserRouter
} from "react-router-dom";
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
// import Login from "./Login";
import Dashboard from "./pages/dashboard";
import {GetOfficers} from "./officer-input";
import Login from "./Login";

// @ts-ignore
ReactDOM.createRoot(document.getElementById("root")).render(
   <App/>
);


// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
