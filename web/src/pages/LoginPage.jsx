import React from 'react';
import LoginForm from '../components/LoginForm.jsx';

export default function LoginPage(){
  return (
    <div className="min-h-screen bg-gray-100 py-16">
      <div className="container">
        <LoginForm />
      </div>
    </div>
  );
}
