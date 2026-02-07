import React from 'react'
import NewsHeader from './components/NewsHeader'
export default function TimelineLayout({children}) {
  return (
    <>
    <NewsHeader title={"Timeline"} text={"Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor Timeline"}/>
    {children}
    </>
  )
}