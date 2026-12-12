import React, {HTMLAttributes, useReducer} from 'react';

interface State {
    count: number
}

type CounterAction =
| { type: "reset" }
| { type: "setCount"; value: State['count'] }

const initialState: State = { count: 0 };

function stateReducer(state: State, action: CounterAction): State {
    switch (action.type) {
        case "reset":
            return initialState;
        case "setCount":
            return { ...state, count: action.value };
        default:
            throw new Error("Unknown action");
    }
}

export function UpCounter() {
    const [state, setState] = useReducer(stateReducer, initialState);

    const addTwo = () => setState({ type: "setCount", value: state.count + 2 });
    const reset = () => setState({ type: "reset" });

    return (
        <div>
            <h1>Welcome to my counter</h1>

            <p>Count: {state.count}</p>
            <button onClick={addTwo}>Add 2</button>
            <button onClick={reset}>Reset</button>
        </div>
    );
}