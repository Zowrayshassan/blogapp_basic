import React from 'react'
import { LogIn } from 'lucide-react'
import {  Button } from './ui/button'


function Authbutton() {
  return (
    <div>
            <Button variant="outline" size="sm" className="transition duration-75 ease-in cursor-pointer hover:scale-105">
                     <LogIn />  SignIn
            </Button>
    </div>
  )
}

export default Authbutton
