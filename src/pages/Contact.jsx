import React from 'react';
import Card from '../components/Card';

export default function Contact() {
  const contacts = [
    { name: "John Doe", phone: "1234567890" },
    { name: "Jane Smith", phone: "9876543210" },
    { name: "Alex Johnson", phone: "5555555555" },
    { name: "Maria Lee", phone: "4444444444" },
    { name: "David Kim", phone: "3333333333" },
    { name: "Sara Brown", phone: "2222222222" },
    { name: "Chris Green", phone: "1111111111" },
    { name: "Emma White", phone: "9999999999" },
    { name: "Michael Black", phone: "8888888888" },
    { name: "Olivia Gray", phone: "7777777777" },
  ];

  return (
    <div>
      <h2>Contact List</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {contacts.map((c, index) => (
          <Card key={index} name={c.name} phone={c.phone} />
        ))}
      </div>
    </div>
  );
}