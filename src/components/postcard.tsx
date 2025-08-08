import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import React from "react";
import Link from 'next/link';
import { Heart } from "lucide-react";
import { MessageCircleDashed } from "lucide-react";
import { IS_LIKED } from './constants';



// ✅ Added createdAt in props
interface CardProps {
  title: string;
  id: number;
  content: string | null;
  name: string | null;
  image: string | null;
  createdAt: Date; // ✅ Date type from Prisma
}

function PostCard(props: CardProps) {
  
  return (
    <div className="hover:transform hover:scale-105 transition duration-75 ease-in cursor-pointer">
      <Card>
        <CardHeader className="flex items-center gap-3">
          <Avatar>
          
            <AvatarImage src={props.image || "https://github.com/shadcn.png"} />
            <AvatarFallback>{props.name?.charAt(0) || "A"}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-bold text-uppercase">{props.name || "Unknown Author"}</p>
            <p className="text-xs text-gray-500">{props.createdAt.toLocaleDateString()}</p>
          </div>
        </CardHeader>

        <CardTitle className="text-2xl font-mono text-left px-6 underline">
          <Link href={`/post/${props.id}`}>
            <p>{props.title}</p>
          </Link>
          </CardTitle>

        <CardContent className="">
          <p>{props.content || "No content available"}</p>
        </CardContent>
        <CardFooter className="flex gap-5 text-gray-500 text-xs text-center">
           <p className="flex items-center gap-2 hover:bg-red">
             <Heart fill={IS_LIKED ? "red" : "none"} color={IS_LIKED ? "red" : "gray"} />
             <span>10</span>
             </p>
          <p className="flex items-center gap-2 hover:bg-red"  ><MessageCircleDashed />  <span>5</span></p>

        </CardFooter>
      </Card>
    </div>
  );
}

export default PostCard;
