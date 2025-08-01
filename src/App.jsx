import { useState } from "react";
import "./App.css";
import data from "./data";

const App = () => {
    const [number, setNumber] = useState(0);
    const [text, setText] = useState([]);
    const handleNumber = (event) => {
        setNumber(event.target.value);
    };
    const submitForm = (event) => {
        event.preventDefault();
        const newText = data.slice(0, number);
        setText(newText);
    };
    return (
        <div className="app">
            <div className="app-container">
                <h2>tired of boring lorem ipsum?</h2>
                <form onSubmit={submitForm}>
                    <label htmlFor="number">Paragraphs : </label>
                    <input
                        max="10"
                        min="0"
                        type="number"
                        name="number"
                        id="number"
                        value={number}
                        onChange={handleNumber}
                    />
                    <button type="submit" className="btn btn-success">
                        generate
                    </button>
                </form>
                {text.map((paragraph, index) => {
                    return <p key={index}>{paragraph}</p>;
                })}
            </div>
        </div>
    );
};

export default App;
