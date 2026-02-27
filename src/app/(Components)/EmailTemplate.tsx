import * as React from 'react';

interface EmailTemplateProps {
  name: String;
  email: String;
  message: String;
}

export function EmailTemplate({ name,email,message }: EmailTemplateProps) {
  return (
    <div>
      <h1>Hey, Mangai!</h1>
      <p>We got One new Enquiry</p>
      <span>
        <p>Name:<span>{name}</span></p>
        <p>Email:<span>{email}</span></p>
        <p>Message:<span>{message}</span></p>
      </span>
    </div>
  );
}