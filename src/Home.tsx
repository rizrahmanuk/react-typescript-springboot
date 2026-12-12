
import {UpCounter} from "./utilities/UpCounter";
import {Link, useNavigate} from "react-router-dom";
import {useEffect} from "react";

export function Home () {
    const navigate = useNavigate();

        useEffect(() => {
            const isAuthenticated = true; // Assume user is not authenticated

            if (!isAuthenticated) {
                navigate('login', {replace: true});
            }
        }, [navigate]);
        navigate('login', {replace: true});

    return (

    <div className="App">
        <header className="App-header">
            <text>Welcome to Rizwan's Home</text>
            <UpCounter/>

            <p>Edit <code>src/App.tsx</code> and save to reload.</p>
            <Link to="/login" className="btn btn-primary">Login</Link>
            {/*<Text children={<GetOfficers/>} key={'xxxx'} as={'p'}/>*/}
            {/*<Text as={"h1"} children={ <text> <GetOfficers/> </text>} key={"12345"}/>*/}
        </header>


    </div>
)
}
