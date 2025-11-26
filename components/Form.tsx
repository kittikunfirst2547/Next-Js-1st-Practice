'use client';

import React from 'react';
import { createCamps } from "@/utils/action";
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';


const SubmitButton = () => {
  const {pending} = useFormStatus()
return <button type='submit' disabled={pending}>
    {pending ? 'Submitting...' : 'Submit'}  
</button>
}
const Form = () => {
  const [message,formAction] = useActionState(createCamps,null)
  return (
    <>
    { message && <h1>{message}</h1>}
    <form action={formAction} className="flex flex-col gap-3 p-4 border w-fit">
      <div>Form</div>

      <input
        type="text"
        name="title"
        className="border p-1"
        placeholder="Camping Name"
        defaultValue="Korat Route 3060"
      />

      <input
        type="text"
        name="location"
        className="border p-1"
        placeholder="Location"
        defaultValue="Korat"
      />

      <SubmitButton/>
    </form>
    </>
    
  );
};

export default Form;
