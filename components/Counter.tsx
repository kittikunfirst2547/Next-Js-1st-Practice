'use client'
import { useState } from 'react'
import React, { use } from 'react'
import Link from 'next/link'
const Counter = () => {
    const [count, setCount] = useState(0)
  return (
    <div className='text-6xl' gap-10>
        <button onClick={() => setCount(count - 1)}>-</button>
        {count}
        <button onClick={()=> setCount(count + 1)}>+</button>
    </div>
  )
}

export default Counter