import Link from 'next/link'
import React from 'react'

export const Nav = () => {
  return (
   <>
    <nav>
        <div className="nav-logo">
            <Link href='/'>Silhoutee</Link>
        </div>
        <div className="nav-links">
            <Link href="/">Index</Link>
            <Link href="/archive">Archive</Link>
            <Link href="/contact">Contact</Link>
        </div>
    </nav>
   </>
  )
}
