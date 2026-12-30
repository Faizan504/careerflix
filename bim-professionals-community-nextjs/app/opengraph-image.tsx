/* The share image used when a page is posted on LinkedIn, WhatsApp, X or Slack. */
import { ImageResponse } from 'next/og';

export const alt = 'BIM Professionals Community: BIM services and the global BIM community';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#1b2a4a', color: '#f8f9fc' }}>
        <svg width="96" height="96" viewBox="0 0 32 32"><path fill="#f08a3c" d="M16 4 27 10 16 16 5 10z" /><path fill="none" stroke="#f8f9fc" strokeWidth="2" strokeLinejoin="round" d="M5 10v12l11 6 11-6V10M16 16v12" /></svg>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>BIM Professionals Community</div>
          <div style={{ fontSize: 34, color: '#c9d2e3' }}>BIM services by assessed members, and a free community for BIM knowledge, learning and careers.</div>
        </div>
        <div style={{ fontSize: 28, color: '#f08a3c' }}>Connect. Learn. Build. Grow.</div>
      </div>
    ),
    size
  );
}
