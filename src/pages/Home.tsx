import React, {useEffect, useState} from 'react';
import axios from 'axios';
import '../App.css';
import {json} from "node:stream/consumers";
import {Button, TextField} from "@mui/material";
import {NavLink, useNavigate} from "react-router-dom";
import fetchData from "../axios-utilities/fetch-data";
import {Link} from "@toolpad/core/shared/Link";

function Home() {
    const navigate = useNavigate();
    let [userItem, setUserItem] = useState([Map<string, string>]);
    const [loading, setLoading] = useState(false);
    let [error, setError] = useState("");
    let [navigated, setNavigated]=useState(false);

    const token = localStorage.getItem("token");
    const username = localStorage.getItem("username");

    useEffect(() => {
        const controller = new AbortController(); // Axios supports AbortController
        setLoading(true);
        const fetchData = async () => {
            error = "";

                try {
                    const res = await axios.get("http://localhost:8080/auth/user/userProfile", {
                        params: {"username": username},
                        responseType: "json",
                        headers: {
                            "Authorization": "Bearer " + token,
                            "Access-Control-Allow-Origin": "http://localhost:3000"
                        },
                        signal: controller.signal,

                        // headers: { Authorization: `Bearer ${token}` }, // example for auth
                    });

                    console.log(res.data.username + res.data.firstname)
                    setUserItem(res.data);

                } catch (error) {

                    // Distinguish between cancellation, network errors, and HTTP errors
                    if (axios.isCancel?.(error) || axios.isAxiosError(error) && error?.name === 'CanceledError') return;
                    if (axios.isAxiosError(error) && error.response) {
                        // Server responded with a non-2xx status
                        error = `Server error: ${error?.response.status} ${error?.response.statusText}`;
                    } else if (axios.isAxiosError(error) && error.response && error.response.request) {
                        // No response received
                        error = "Network error: no response from server";
                    }
                    if (axios.isAxiosError(error) && error.response) {
                        console.log(error.response.status, error.response.duration);
                    } else if (axios.isAxiosError(error)) {
                        // Something else happened while setting up the request
                        error = `Request error: ${error.message}`;
                    }
                }
                return () => controller.abort();

        };
        setLoading(false);
        let data = fetchData();
        return () => controller.abort();

        // Cleanup: cancel in-flight request on unmount
    }, [userItem, error, loading, fetchData]); // Empty dependency array: run once on mount

    let jsonString: string = JSON.stringify(userItem);
    let revivedJson = JSON.parse(jsonString)
    localStorage.setItem("userItem", jsonString);
    //below function is still being assimilated and not used
    function reviver(key: string, value: any): any {
        return new Map<String, any>().set(key, value);
    }


    if (loading) return <p>Loading users…</p>;
    if (error) return <p role="alert">{error}</p>;

    function submitToEdit() {
        if(!navigated) {

            navigate("/home-edit", {replace: false});
            setNavigated( true);
        }
    }

    return (
        <div className={'login-page'}>
            {userItem && (
                <form onSubmit={submitToEdit}>
                <span>
                    <div>Username: <TextField value={revivedJson.username}/></div>
                    <div>Firstname:  <TextField value={revivedJson.firstname}/></div>
        <div>Lastname: <TextField value={revivedJson.lastname}/></div>

        <div>Is enabled:<TextField value={(revivedJson?.enabled) ? 'true' : 'false'}/></div>
                    <div> Token expired: <TextField value={revivedJson?.tokenExpired ? 'true' : 'false'}/></div>
            <div><Button type="submit">Edit (Navigation)</Button></div>
<NavLink to={{pathname:'/home-edit'}}>
                Edit (NavLink)
            </NavLink>
                </span>
                </form>
            )}
        </div>
    );

}

export default Home;