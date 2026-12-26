import { ImageResponse } from 'next/og'

import { getSiteUrl, SITE_NAME, SITE_ROLE } from '@/lib/site'

export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

export default function OpenGraphImage() {
  const domain = new URL(getSiteUrl()).hostname

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px',
          backgroundColor: '#111412',
          color: '#f4f6f4',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <div
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '9999px',
              backgroundColor: '#5a9a70',
            }}
          />
          <span
            style={{
              fontSize: '22px',
              color: '#9db8a5',
              letterSpacing: '0.04em',
            }}
          >
            {domain}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          <span
            style={{
              fontSize: '28px',
              color: '#73b488',
              fontWeight: 500,
            }}
          >
            {SITE_ROLE}
          </span>
          <h1
            style={{
              margin: 0,
              fontSize: '74px',
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
            }}
          >
            {SITE_NAME}
          </h1>
          <p
            style={{
              margin: 0,
              fontSize: '26px',
              color: '#a3aba5',
              maxWidth: '820px',
              lineHeight: 1.4,
            }}
          >
            Scalable software architecture, cloud automation, and applied
            Generative AI.
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '24px',
            fontSize: '20px',
            color: '#7e8781',
          }}
        >
          <span>Next.js</span>
          <span>·</span>
          <span>Cloud Systems</span>
          <span>·</span>
          <span>UI/UX Engineering</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  )
}
