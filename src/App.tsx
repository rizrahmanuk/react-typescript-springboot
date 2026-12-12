import React, {HTMLAttributes, useReducer} from 'react';
import './App.css';
import {JSX} from 'react/jsx-runtime';
import AuthProvider from "./provider/authProvider";
import Routes from "./routes";
import  { useNavigate } from 'react-router-dom'

// Narrow the tags to p, span, h1, etc
type AS = Extract<keyof JSX.IntrinsicElements, 'p' | 'span' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5'>;

interface Props {
    children: React.ReactNode;
    as: AS;
    key: string;
    // ... other props here
}

export function Text(props: Props) {

    // Render the text with the appropriate HTML tag.
    return (
        <HTMLTag as={props.as}>
            {props.children}
        </HTMLTag>
    );
}

interface HTMLTagProps extends HTMLAttributes<HTMLOrSVGElement> {
    as: AS;
}

function HTMLTag({as: As, ...otherProps}: HTMLTagProps) {
    return <As {...otherProps} />;
}

function App() {
    return (
        <AuthProvider>
            <Routes />
        </AuthProvider>
    );
}

export default App;












