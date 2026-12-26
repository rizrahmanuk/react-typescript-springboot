import React, { useEffect, useState } from 'react';
import axios, {AxiosResponse} from 'axios';
import './App.css';
import {json} from "node:stream/consumers";
import {getValue} from "@testing-library/user-event/dist/utils";

function Home() {
    const [userItem, setUserItem] = useState([Map<string, string>]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const token = localStorage.getItem("token");
    const username = localStorage.getItem("username");

    useEffect(() => {
        const controller = new AbortController(); // Axios supports AbortController
        const fetchData = async () => {
            setLoading(true);
            setError("");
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
                setUserItem(res.data);
                console.log( res.data.username +  res.data.firstname)

            } catch(error)  {

                    // Distinguish between cancellation, network errors, and HTTP errors
                    if (axios.isCancel?.(error) || axios.isAxiosError(error) && error?.name === 'CanceledError') return;
                    if (axios.isAxiosError(error) && error.response) {
                        // Server responded with a non-2xx status
                        setError(`Server error: ${error?.response.status} ${error?.response.statusText}`);
                    } else if ( axios.isAxiosError(error) && error.response && error.response.request) {
                        // No response received
                        setError("Network error: no response from server");
                    } if (axios.isAxiosError(error) && error.response) {
                    console.log(error.response.status, error.response.duration);
                    } else if (axios.isAxiosError(error)) {
                        // Something else happened while setting up the request
                        setError(`Request error: ${error.message}`);
                    }
            }
             finally {
                setLoading(false);
            }

        };

        fetchData();
        return () => controller.abort(); // Cleanup: cancel in-flight request on unmount
    }, []); // Empty dependency array: run once on mount

    let jsonString: string = JSON.stringify(userItem);
    let revivedJson = JSON.parse(jsonString)

    //below function is still being assimilated and not used
    function reviver( key: string, value: any ): any {
        return new Map<String, any>().set(key, value);
    }


    if (loading) return <p>Loading users…</p>;
    if (error) return <p role="alert">{error}</p>;

    return (
        <div className={'login-page'}>
            {userItem && (
                <div>
                    <h2>User Information</h2>
                    <div>
                        { revivedJson.username }
                    </div>
                    <div>
                        { revivedJson.firstname }
                    </div>
                    <div>
                        { revivedJson.lastname }
                    </div>
                    <div>
                      Is enabled:  { (revivedJson?.enabled) ? 'true' : 'false' }
                    </div>
                    <div>
                        Token expired:  { revivedJson?.tokenExpired ? 'true' : 'false' }
                    </div>

                    {/* private String firstname;
                        private String lastname;
                        private String username;
                        private String password;
                        private boolean enabled;
                        private boolean tokenExpired;*/}
                </div>
            )
            }
        </div>
    );
}

export default Home;