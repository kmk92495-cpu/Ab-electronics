
import React from 'react';

export default function App() {
  return (
    <div style={{
      fontFamily: 'Arial',
      padding: '20px',
      background: '#f1f5f9',
      minHeight: '100vh'
    }}>
      <h1 style={{color: '#102a43'}}>
        AB Electronics
      </h1>

      <h3>Installment Management System</h3>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))',
        gap: '15px'
      }}>
        {[
          'Customers',
          'Products',
          'Installments',
          'Payments'
        ].map(item => (
          <div key={item} style={{
            background: 'white',
            padding: '25px',
            borderRadius: '12px',
            boxShadow: '0 2px 8px #ddd'
          }}>
            <h3>{item}</h3>
            <p>Manage {item}</p>
          </div>
        ))}
      </div>

      <p>Welcome to AB Electronics Admin Panel.</p>
    </div>
  );
}
