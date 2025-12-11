// ==============================================================================
// COUNTER COMPONENT - TypeScript Conversion
// ==============================================================================
// This is a class-based React component converted from JavaScript to TypeScript
//
// CONVERSION STEPS APPLIED:
// 1. Extended Component with generic type parameters: Component<Props, State>
// 2. Created an interface for the component state
// 3. Added explicit return type annotation to methods
// 4. Typed 'this.state' and 'this.setState' with proper TypeScript generics
// 5. Changed file extension from .jsx to .tsx
// 6. Added comprehensive JSDoc comments
// ==============================================================================

import React, { Component } from 'react';

/**
 * State interface for the Counter component
 * Defines the shape of the component's internal state
 * 
 * @interface CounterState
 * @property {number} count - The current count value, initialized to 0
 */
interface CounterState {
  count: number;
}

/**
 * Counter component - A class-based component that manages a count state
 * 
 * TYPESCRIPT BENEFITS HERE:
 * - Component<Props, State>: Generic typing for component props and state
 * - Props set to {} (empty) because this component doesn't accept props
 * - State typed with CounterState interface
 * - Type checking on setState and state access
 * - Arrow functions automatically bind 'this' context
 */
class Counter extends Component<{}, CounterState> {
  /**
   * Initialize the component state
   * 
   * @type {CounterState}
   * The count starts at 0 and will be incremented on button click
   */
  state: CounterState = {
    count: 0,
  };

  /**
   * Increment method - Updates the count by 1
   * 
   * Arrow function syntax ensures 'this' is bound correctly
   * Type checking ensures we can only update 'count' to a number
   * 
   * @returns {void}
   */
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  /**
   * Render method - Required method for class components
   * 
   * @returns {JSX.Element} The component's JSX output
   * 
   * TYPESCRIPT BENEFITS:
   * - Return type explicitly set to JSX.Element
   * - Type safety on this.state.count (guaranteed to be a number)
   * - Type safety on this.increment (guaranteed to be a function)
   */
  render(): JSX.Element {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
