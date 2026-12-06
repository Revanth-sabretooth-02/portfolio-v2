import Link from 'next/link';
import React from 'react';

export default function DashboardPage() {
  // Replace this placeholder string with your actual link from Looker Studio
  const lookerStudioUrl = "https://datastudio.google.com/embed/reporting/648ce961-bb2b-4119-9ddb-7e3e74150796/page/0lqzF";

  return (
  <div style={{ width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
    
    {/* Heading changed to clean White */}
    <h2 style={{ fontSize: '28px', fontWeight: '600', marginBottom: '10px', color: '#ffffff' }}>
      Live Multi-Cloud Posture Assessment
    </h2>
    
    {/* Paragraph changed to a muted, readable gray (matches your home page) */}
    <p style={{ fontSize: '15px', color: '#9ca3af', marginBottom: '30px', lineHeight: '1.5' }}>
      This serverless automation engine aggregates security configurations, inventory metrics, 
      and IAM exposure indicators across cloud provider boundaries, streaming compliance data directly into a BigQuery warehouse.
    </p>
    
    {/* Container holding the embedded dashboard */}
    <div style={{ position: 'relative', width: '100%', height: '750px', boxShadow: '0 4px 12px rgba(6, 182, 212, 0.15)', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(34, 211, 238, 0.2)' }}>
      <iframe
        src={lookerStudioUrl}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: '0' }}
        allowFullScreen
        sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
      />
    </div>
  </div>
);
}