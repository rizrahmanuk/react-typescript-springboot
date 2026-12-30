import {Button, TextField} from "@mui/material";
import React, {useState} from 'react';
import '../App.css';
import {useNavigate} from "react-router-dom";


export default function HomeEdit() {
    const controller = new AbortController();
    const navigate = useNavigate();


    const handleSubmit = (e: any) => {
        e.preventDefault();


        console.log(e.target.value); // { sample: "value entered" }
    }

    let userItemString = localStorage.getItem("userItem");
    let userItem = userItemString === null ? `"userItem":"not found"` : JSON.parse(userItemString.toString());
    const [localState, setLocalState] = useState(userItem);

    if(userItemString===null){
        navigate("/login", {replace: true});
    }

    return (
        <div className={'login-page'}>
            <form onSubmit={handleSubmit}>
                <span>
                    <div>Username: <input type="text"
                                          defaultValue={localState?.firstname}/></div>
                    <div>Firstname:  <input type="text" defaultValue={localState?.firstname}/></div>
        <div>Lastname: <input defaultValue={localState?.lastname}/></div>

        <div>Is enabled:<TextField value={(localState?.enabled) ? 'true' : 'false'}/></div>
                    <div> Token expired: <TextField value={localState?.tokenExpired ? 'true' : 'false'}/></div>
            <div><Button type="submit">Save</Button></div>

                </span>
            </form>

        </div>
    );
}

