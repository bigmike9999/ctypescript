// ==============================================================================
// GREETING COMPONENT - TypeScript Conversion
// ==============================================================================
// This is a functional React component converted from JavaScript to TypeScript
//
// CONVERSION STEPS APPLIED:
// 1. Added React import (required for JSX)
// 2. Created an interface to define the component props type
// 3. Added explicit type annotations to function parameters
// 4. Changed file extension from .jsx to .tsx
// 5. Added JSDoc comments for better code documentation
// ==============================================================================

import React from 'react';

/**
 * Props interface for the Greeting component
 * Defines what properties this component expects to receive
 * 
 * @interface GreetingProps
 * @property {string} name - The name to display in the greeting message
 */
interface GreetingProps {
  name: string;
}

/**
 * Greeting component - A functional component that displays a personalized greeting
 * 
 * @param {GreetingProps} props - Component properties containing the name
 * @returns {JSX.Element} A div element containing the greeting message
 * 
 * TYPESCRIPT BENEFITS HERE:
 * - Type safety: The 'name' property is strictly typed as string
 * - IntelliSense: IDE provides autocomplete for props
 * - Compile-time checking: Ensures only strings are passed as 'name'
 */
const Greeting = ({ name }: GreetingProps): JSX.Element => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
