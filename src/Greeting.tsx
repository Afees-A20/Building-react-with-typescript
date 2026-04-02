import React from 'react';

//  Step 1: Define props type
// This enforces that 'name' must be a string.
interface GreetingProps {
  name: string;
}

// Step 2: Annotate component with React.FC
// React.FC<GreetingProps> ensures type safety for props.
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
