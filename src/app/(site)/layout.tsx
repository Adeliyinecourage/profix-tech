import type { Metadata } from 'next'
import React from 'react'
import './globals.css'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'ProFix Tech | Fix. Build. Connect.', template: '%s | ProFix Tech' },
  description:
    'ProFix Tech provides professional device repairs, motherboard repairs, IT infrastructure, security installations and technology sales across Ghana.',
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GH">
      <body>{children}</body>
    </html>
  )
}
