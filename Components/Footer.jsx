import { assets } from '@/Assets/assets'
import Image from 'next/image'
import React from 'react'
import Link from 'next/link'

const Footer = () => {
  return (
    <div className='flex justify-around flex-col gap-2 sm:gap-0 sm:flex-row bg-black py-5 items-center'>
        <Image src={assets.logo_light} alt='' width={120}/>
        
        <p className='text-sm text-white'>
          All right reserved. Copyright @blogger
        </p>

        <div className='flex gap-3'>
            <Link href="https://facebook.com" target="_blank">
                <Image src={assets.facebook_icon} alt='facebook' width={40} />
            </Link>

            <Link href="https://twitter.com" target="_blank">
                <Image src={assets.twitter_icon} alt='twitter' width={40} />
            </Link>

            <Link href="https://plus.google.com" target="_blank">
                <Image src={assets.googleplus_icon} alt='google plus' width={40} />
            </Link>
        </div>
    </div>
  )
}

export default Footer