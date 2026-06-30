'use client'

import Image from "next/image"
import { useEffect, useState } from "react"

function Home(){

   const [currentIndex,setCurrentIndex] = useState(0)
   const [ispaused,setIspaused] = useState(false)

   const images = [
      {
         url:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4',
         alt:'Instrument Laptop',
         caption:'This is a Laptop with an instrument on it'
      },
      {
         url:'https://images.unsplash.com/photo-1779896412317-5768a1911afb?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
         alt:'Another Image',
         caption:'This is another image'
      },
      {
         url:'https://images.unsplash.com/photo-1781902834597-25a42a64b3c9?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
         alt:'Instrument Laptop',
         caption:'This is a Laptop with an instrument on it'
      }
   ]


   useEffect(()=>{

      if(ispaused) return;

      const interval = setInterval(() => {
          setCurrentIndex((prev)=> prev === images.length - 1 ? 0 : prev + 1)  
      }, 3000);

      return()=>{
         clearInterval(interval)
      }
   },[ispaused,images.length])


    return(
<div
          className="w-full h-screen bg-black/80 overflow-hidden" // overflow-hidden zaroori
          onMouseEnter={() => setIspaused(true)}
          onMouseLeave={() => setIspaused(false)}
        >
          {/* Wrapper jo move hoga */}
          <div
            className="flex h-full transition-transform duration-700 ease-in-out" // flex zaroori
            style={{transform: `translateX(-${currentIndex * 100}%)`}}
          >
             {images.map((image, index)=>(
                // Har image ke liye alag slide
                <div key={index} className="min-w-full h-full relative"> {/* min-w-full + relative */}
                   <Image
                      src={image.url}
                      priority={index === 0} // Sirf pehli pe
                      fill
                      alt={image.alt}
                      className="object-cover"
                      sizes="100vw"
                   />
                   {/* Caption */}
                   <div className="absolute bottom-6 left-6 bg-black/60 text-white px-4 py-2 rounded-lg">
                      {image.caption}
                   </div>
                </div>
             ))}
          </div>
        </div>
    )
}

export default  Home