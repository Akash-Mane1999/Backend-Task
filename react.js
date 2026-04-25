//1
function Parent() {
  const [name, setName] = React.useState("Akash");

  return <Child username={name} />;
}
function Child(props) {
  return <h1>Hello {props.username}</h1>;
}

//2
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
    </div>
  );
}

export default Counter;

//3
import { useEffect, useState } from "react";

function Example() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())
      .then(data => setData(data));
  }, []); // runs once on mount

  return <div>{data.length} posts</div>;
}

//4
//In React, a controlled component is an input element (like <input>, <textarea>, or <select>) whose value is entirely managed by the component's state.
// Instead of the DOM maintaining its own internal state, React becomes the "single source of truth" for the input's value.

//5

import { useState } from "react";

function Form() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" onChange={handleChange} placeholder="Name" />
      <input name="email" onChange={handleChange} placeholder="Email" />
      <input name="password" type="password" onChange={handleChange} placeholder="Password" />
      <button type="submit">Submit</button>
    </form>
  );
}


//6
const handleSubmit = (e) => {
  e.preventDefault();

  if (!form.name || !form.email || !form.password) {
    alert("All fields are required");
    return;
  }

  if (!form.email.includes("@")) {
    alert("Invalid email");
    return;
  }

  console.log("Form Submitted", form);
};
//7
 
//Lifting state up is a React pattern where shared state is moved from child components to their closest common ancestor.

//8
//A component re-renders when:

//State changes (useState)
//Props change
//Parent re-renders
//Context changes

//9
//I Sensitivity: Use useState for data that the user needs to see updated on the screen. Since useRef does not trigger a re-render, any changes made to a ref's .current property will not be visible to the user until a re-render is triggered by something else.
//Synchronous vs. Asynchronous: When you update state via useState, the change is not immediate; React schedules a render to update the UI. In contrast, useRef updates are synchronous, meaning the new value is available instantly after you assign it.
//DOM Interaction: useRef is the standard way to interact with the underlying DOM. For example, you would use a ref to programmatically focus a text input or measure the dimensions of a specific element.
//Performance: useRef can be used to optimize performance by avoiding unnecessary re-renders for values that don't impact the visual output, such as tracking a WebSocket connection or a debounce timer

//10
function List() {
  const items = ["Apple", "Banana", "Mango"];

  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}