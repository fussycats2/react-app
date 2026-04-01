import "./Greeting.css";

const Greeting = ({names, variant}) => {
    // return style={{ color: "blue", fontSize: "20px" }}>hello, {names}!</style=>;
    return <h1 className={`hello ${variant}`}>hello, {names}!</h1>;
};

export default Greeting;