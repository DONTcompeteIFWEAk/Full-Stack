const heading = React.createElement("h1",
    {id: "Heading"}, "Hello World from React" );
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);

const parent = React.createElement("div", {id : "parent"}, React.createElement("div", {id : "child"}, React.createElement("h1",{}, "this is my h1 tag")))

root.render(parent);