import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';
export const alt = 'SFA Solutions — Medical Billing Services';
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
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
          <div
            style={{
              background: '#2DAA6F',
              borderRadius: '8px',
              padding: '8px 20px',
              color: '#ffffff',
              fontSize: '14px',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            SFA Solutions
          </div>
        </div>
        <div
          style={{
            fontSize: '56px',
            fontWeight: 800,
            color: '#ffffff',
            lineHeight: 1.1,
            maxWidth: '800px',
            marginBottom: '24px',
          }}
        >
          Maximize Revenue. Reduce Denials. Stay Compliant.
        </div>
        <div style={{ fontSize: '24px', color: 'rgba(255,255,255,0.85)', maxWidth: '640px' }}>
          End-to-end medical billing services for healthcare practices.
        </div>
      </div>
    ),
    size,
  );
}
