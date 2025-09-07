import React from 'react';
import LeadForm from '../components/LeadForm.jsx';

export default function PublicFormPage(){
  return (
    <div className="min-h-screen bg-gray-100 py-16">
      <div className="container">
        <LeadForm />
      </div>
    </div>
  );
}
