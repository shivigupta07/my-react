// const heading = React.createElement("h1", {id:"heading", xyz:"abc"}, "Hello World using React"); 
// // the above object is for attributes
// console.log(heading);
const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);

// nested html
const parent = React.createElement("div", { id: "parent" },
    [React.createElement("div", { id: "child1" },
        [React.createElement("h1", {}, "I'm a h1"),React.createElement("h2", {}, "I'm a h2")]
    ),
React.createElement("div", { id: "child2" },
        [React.createElement("h1", {}, "I'm a h1"),React.createElement("h2", {}, "I'm a h2")]
    )]
)
root.render(parent);
console.log(parent);