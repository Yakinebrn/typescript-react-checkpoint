import React from "react";

// defining the interface 
interface GreetingProps {
  name: string; // Ensures that name is always a string
}

// defining the functional component
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
