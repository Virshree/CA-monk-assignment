import React, { useState } from 'react'
import { Button } from './components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './components/ui/dialog'
import { Label } from './components/ui/label';
import { Input } from './components/ui/input';
function AddBlog() {
    const [open,setOpen]=useState(false);
  return (
    <div>
        <Dialog open={open} onOpenChange={setOpen}>
     <DialogTrigger asChild>
    <Button className='gap-20 p-3 text-xl bg-indigo-900 text-white cursor-pointer'>Create Blog</Button>
    </DialogTrigger>
    <DialogContent  onInteractOutside={(e) => {e.preventDefault();}}>
    <DialogHeader>
        <DialogTitle>Add New Blog</DialogTitle>
        <DialogDescription>Fill out form details.</DialogDescription>
    </DialogHeader>
    <form>
        <div className='flex flex-col gap-2'>
        <Label className='text-xl font-bold '>Title</Label>
        <Input className='w-full'/>
        </div>
        <div className='flex flex-col gap-2'>
        <Label className='text-xl font-bold '>Description</Label>
        <Input className='w-full'/>
        </div>
        <div className='flex flex-col gap-2'>
        <Label className='text-xl font-bold '>Image URL</Label>
        <Input className='w-full'/>
        </div>
        <div className='flex flex-col gap-2'>
         <Label className='text-xl font-bold '>Category</Label>
         <div className='flex flex-wrap justify-between border rounded p-2'>
            {['TECH','FIANACE','LIFESTYLE','CAREER','REGULATIONS'].map((cat)=>(
                <label key={cat} className='flex gap-2 items-center'>
                    <input type='checkbox'  checked/>
                    {cat}</label>
            ))}
         </div>
        </div>
        <DialogFooter>
            <div className='m-auto'>
            <Button className='m-3 p-3 bg-indigo-900 text-white font-bold cursor-pointer text-md'>Add Blog</Button>
            <Button className=' bg-indigo-900 text-white font-bold cursor-pointer text-md'>Cancel</Button>
            </div>
          
        </DialogFooter>
    </form>
    </DialogContent>
    </Dialog>
    </div>
  )
}

export default AddBlog