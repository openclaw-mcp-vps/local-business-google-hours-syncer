import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Google Hours Syncer — Bulk Sync Business Hours Across Locations',
  description: 'Bulk update and sync business hours across multiple Google My Business locations with holiday scheduling. Save hours every week.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4eb61fc4-d22d-46d7-b835-435d7be56002"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
