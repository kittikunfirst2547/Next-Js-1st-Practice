import React from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import './globals.css'
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kittikun',
  description: 'NextJS 15 Tutorial',
  keywords: 'Kittikun , React , Thailand , Nextjs'
}
  

const layout = ({children}: {children: React.ReactNode}) => {
  return (
    <html>
      <body>
        <Navbar/>
        {children}
      </body>
    </html>
  )
}

export default layout