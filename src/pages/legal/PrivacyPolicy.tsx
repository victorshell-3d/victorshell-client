import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Footer } from '../../components/layout/Footer';

export const PrivacyPolicy = () => {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | VictorShell</title>
        <meta name="description" content="VictorShell Privacy Policy and data protection guidelines." />
      </Helmet>

      <div style={{ padding: '6rem 5% 4rem', maxWidth: '800px', margin: '0 auto', minHeight: '60vh', color: 'var(--text-main)' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Privacy Policy</h1>

        <div style={{ fontSize: '1rem', lineHeight: '1.8', color: 'var(--text-secondary)' }}>
          <p style={{ marginBottom: '1.5rem' }}>Last updated: {new Date().toLocaleDateString()}</p>

          <p style={{ marginBottom: '1.5rem' }}>
            VictorShell Studio ("VictorShell", "we", "our", or "us") is committed to protecting your privacy. This Privacy Policy outlines how we collect, use, and safeguard information when you use our WebGPU 3D rendering platform, product configurators, and enterprise software services.
          </p>

          <h2 style={{ fontSize: '1.5rem', color: 'var(--text-main)', marginTop: '2rem', marginBottom: '1rem' }}>1. Data Collection & Device Telemetry</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            We collect minimal device and hardware telemetry necessary to optimize real-time WebGPU and WebGL 3D graphics performance. This includes GPU vendor details, screen resolution, browser capabilities, and anonymous interaction metrics within our 3D configurators.
          </p>

          <h2 style={{ fontSize: '1.5rem', color: 'var(--text-main)', marginTop: '2rem', marginBottom: '1rem' }}>2. Account Credentials & Authentication</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            When you register or sign in via Google OAuth, we receive basic identity information (name, email address, and profile picture) authorized by your identity provider. This data is strictly used for account management, authentication, and SDK licensing verification.
          </p>

          <h2 style={{ fontSize: '1.5rem', color: 'var(--text-main)', marginTop: '2rem', marginBottom: '1rem' }}>3. Payment Processing</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            All payment transactions are handled securely by PCI-DSS compliant payment processors (e.g., Stripe, Razorpay). VictorShell does not collect, process, or store complete credit card numbers on our servers.
          </p>

          <h2 style={{ fontSize: '1.5rem', color: 'var(--text-main)', marginTop: '2rem', marginBottom: '1rem' }}>4. Data Protection & Your Rights</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            You maintain full rights to request access to, correction of, or complete deletion of your personal data stored within our ecosystem. You may exercise these rights at any time by submitting a request to our legal team.
          </p>

          <h2 style={{ fontSize: '1.5rem', color: 'var(--text-main)', marginTop: '2rem', marginBottom: '1rem' }}>5. Contact Us</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            If you have any questions regarding this Privacy Policy or our data practices, please contact us at: <br/>
            <strong>privacy@victorshell.com</strong>
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
};
