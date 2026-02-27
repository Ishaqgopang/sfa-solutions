import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';
export const alt = 'About SFA Solutions | Medical Billing Specialists';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #1B3A6B 0%, #0D7E8A 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          padding: '80px',
        }}
      >
        <div style={{ color: '#2DAA6F', fontSize: '16px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '20px' }}>
          About Us
        </div>
        <div style={{ fontSize: '52px', fontWeight: 800, color: '#ffffff', lineHeight: 1.1, maxWidth: '800px', marginBottom: '24px' }}>
          Empowering Healthcare Providers Through Billing Excellence
        </div>
        <div style={{ fontSize: '24px', color: 'rgba(255,255,255,0.85)', maxWidth: '620px' }}>
          150+ practices trust SFA Solutions for revenue cycle management.
        </div>
      </div>
    ),
    size,
  );
}
