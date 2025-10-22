import React, { useState } from 'react';
import './App.css';

function LoginSignup() {
  const [value, setValue] = useState(false); 

  return (
    <div className='main'>

      {value ? (
        <div>
          <h1>Login Page</h1>
          <input className='input' type="text" placeholder="Username"/>
          <input className='input' type="password" placeholder="Password"/>
          <button className='btn'>Log In</button>
          <p>Don't have an account? <a onClick={() => setValue(false)}>Sign Up</a></p>
        </div>
      ) : (
        <div>
          <h1>Sign Up Page</h1>
          <input className='input' type="text" placeholder="Username"/>
          <input className='input' type="number" placeholder="Phone Number"/>
          <input className='input' type="email" placeholder="Email"/>
          <input className='input' type="password" placeholder="Password"/>
          <input className='input' type="password" placeholder="Confirm Password"/>
          <button className='btn'>Sign Up</button>
          <p>Already have an account? <a onClick={() => setValue(true)}>Login</a></p>
        </div>
      )}
    </div>
  );
}

export default LoginSignup;
