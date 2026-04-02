import React, { Component } from 'react';

// Step 1: Define state type
interface CounterState {
  count: number;
}

//  Step 2: Define props type (empty here)
interface CounterProps {}

//  Step 3: Extend Component with typed props and state
class Counter extends Component<CounterProps, CounterState> {
  //  Step 4: Initialize state with correct type
  state: CounterState = {
    count: 0
  };

  // Step 5: Ensure increment method respects state type
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
