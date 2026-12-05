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

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: "dashboard",
                element: <Dashboard />,
            },
            {
                path: "officer-input",
                element: <GetOfficers />,
            },
        ],
    },
]);
// @ts-ignore
ReactDOM.createRoot(document.getElementById("root")).render(
    <RouterProvider
        router={router}
        // fallbackElement={<BigSpinner />}
    />
);

const root = ReactDOM.createRoot(
    document.getElementById('root') as HTMLElement
);
root.render(
    <BrowserRouter>
  <React.StrictMode>
      <Routes>
          <Route path="/" element={<App/>}/>
          <Route path="login" element={<Login/>}/>
          <Route path="dashboard" element={<Dashboard/>}/>
          <Route path="getOfficers" element={<GetOfficers/>}/>

      </Routes>
      </React.StrictMode>
  </BrowserRouter>

);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
