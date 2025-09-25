import { Component } from "react";

// first, im going to define an interface for the component's state
interface CounterState {
  count: number; // the count has to always be a number
}

// after im going to define a class component with state type
class Counter extends Component<Record<string, never>, CounterState> {
  state: CounterState = {
    count: 0,
  };
  
  // increment function
  increment = (): void => {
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
