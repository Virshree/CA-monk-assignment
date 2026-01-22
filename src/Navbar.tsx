import { GraduationCap } from 'lucide-react'
import React from 'react'
import { Button } from './components/ui/button'

function Navbar() {
  return (
    <div className='flex p-3 justify-between bg-gray-50'>
      <div className='flex'>
      <GraduationCap size={50} />
        <h2 className='m-2 text-2xl font-bold'>CA MONK</h2>
      </div>

        <div className='flex gap-12 p-3 text-gray-400 '>
          <span>Tools</span>
          <span>Practice</span>
          <span>Events</span>
          <span>Job Board</span>
          <span>Points</span>
        </div>
        <Button className='gap-20 p-3 text-xl cursor-pointer' >Create Blog</Button>
    </div>
  )
}

export default Navbar