import { Button } from "./ui/button";
import { PlusCircle } from "lucide-react";
import React from "react";
import { LogIn } from "lucide-react";
import Link from "next/link";
import Authbutton from './authbutton';
import { IS_ADMIN } from "./constants";

const navbar = () => {              
  return (
    <header className="sticky top-0 text-gray-900 flex justify-between items-center w-full p-2 px-5 mt-5 md:mx-auto border-b border-gray-900 md:max-w-2xl bg-background/90 backdrop-blur-sm z-10">

        <div>
            <Link href="/">
                 <p className="text-2xl font-bold  transition duration-75 ease-in cursor-pointer hover:scale-105">
                BLOG'Z
            </p>
            </Link>
           
        </div> 
        <div className="gap-11 flex items-center text-sm md:text-md">
          {IS_ADMIN &&  
          
          <Link href="/admin">
             <Button variant="secondary" size="sm" className="bg-gray-900 text-white transition duration-75 ease-in cursor-pointer hover:scale-105">
                <PlusCircle /> New Post
            </Button>
          </Link>

          }
          <Link href="/login">
            <Authbutton></Authbutton>
          </Link>
            
          
        </div>
    </header>
  );
};

export default navbar;
