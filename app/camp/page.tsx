import React from 'react'
import Image from 'next/image'
import Counter from '@/components/Counter'
const page = () => {
  const url = 'https://images.unsplash.com/photo-1506765515384-028b60a970df'
  console.log('page')
  return (
    <div>page
  
      <Counter/>
      <hr />

      <Image
        src={url}
        width={400}
        height={400}
        priority
      />
    </div>
  )
}

export default page