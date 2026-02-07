import React from 'react'
import { useRef } from 'react'
import { useEffect,useState } from 'react'
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css'


export default function LazyImage({src,height,width,cover}) {
    const [inView, setInView] = useState(false);
  const ref = useRef()


  let callback= (entries,observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            setInView(true)
        }
    });
  }
  useEffect(() => {
    let observer = new IntersectionObserver(callback)

    if (ref.current) {
      observer.observe(ref.current)
    }
    return () => {
      observer.disconnect()
    }
  }, [])
  return inView ?(
    <img src={src} style={{height:height, width:width,objectFit:cover}} alt="" />
  ) :
  <img ref={ref} style={{height:height, width:width,objectFit:cover,background:"gray"}}  src="" alt="" />
{/* <Skeleton ref={ref}/> */}
}
