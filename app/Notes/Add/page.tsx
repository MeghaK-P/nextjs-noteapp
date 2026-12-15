"use client"

import { useSession } from "next-auth/react"
import Link from "next/link";
import { redirect } from "next/navigation"
import { MdStickyNote2 } from "react-icons/md";
import { FaXmark } from "react-icons/fa6";

import { FaCheck } from "react-icons/fa";
import { useState } from "react";
import toast from "react-hot-toast";

export default function Add() {
  const { data:session,status } = useSession()
  const[noteDetails,useNoteDetails]=useState({
title:"",description:"",color:"",userMail:session?.user?.email
  })

  console.log(noteDetails);
  
  if (status == "loading") {
    return <p className="text-center mt-10 text-2xl ">Loading...</p>
  }

  if (status == "unauthenticated") {
    redirect('/Login')
  }
  const resetForm=()=>{
    useNoteDetails({title:"",description:"",color:"",userMail:session?.user?.email})
  }

  const addNote=async()=>{
    const userMail=session?.user?.email
    const{title,description,color}=noteDetails
    if(!title||!description||!color||!userMail){
      toast.error("pleasefillmissing fields")
    }else{
      const res=await fetch('/api/notes',{
        method:"POST",
        body:JSON.stringify(noteDetails)
      })
   if(res.status==201){
    toast.success("Note added!!")
    resetForm()
   }
      
    }
  }
  return (
    <div>
      <div className="md:mx-40 m-5">
        <div className="mb-10 flex justify-between items-center">
          <Link href={'/Notes'} className="text-xl flex items-center text-blue-300"><MdStickyNote2 /><span className="ms-2">Notes</span></Link>
                    
        </div>
        <div className="flex items-center justify-centermd:mt-20 mt-5">
          <div className="bordder boder-gray-200 p-5 rounded w-100">
            <h1 className="text-2xl font-bold text-blue-400"> </h1>
              <p className="text-gray-500">Add Notes</p>
              <div className="my-5 flex justify-between items-center">
                <button className="font-bold text-xl"onClick={resetForm}><FaXmark /></button>
                <button onClick={addNote} className="bg-red-400 rounded-xl text-white px-2 flex items-center">Save<FaCheck className="ms-2" /></button>
              </div>
              <div className="flex my-7">
                <h3 className="text-sm text-gray-300">Theme</h3>
                <div className="flex justify-evenly items-center w-full">
                  <div onClick={()=>useNoteDetails({...noteDetails,color:"yellow"})} className={noteDetails.color=="yellow"?"p-2 bg-yellow-300 w-5 h-5 border rounded-full cursor-pointer":"p-2 bg-yellow-300 w-5 h-5 rounded-full cursor-pointer"}></div>
                  <div onClick={()=>useNoteDetails({...noteDetails,color:"red"})} className={noteDetails.color=="red"?"p-2 bg-red-300 w-5 h-5 border rounded-full cursor-pointer":"p-2 bg-red-300 w-5 h-5 rounded-full cursor-pointer"}></div>
                  <div onClick={()=>useNoteDetails({...noteDetails,color:"green"})} className={noteDetails.color=="green"?"p-2 bg-green-300 w-5 h-5 border rounded-full cursor-pointer":"p-2 bg-green-300 w-5 h-5 rounded-full cursor-pointer"} ></div>
                  <div onClick={()=>useNoteDetails({...noteDetails,color:"blue"})} className={noteDetails.color=="blue"?"p-2 bg-blue-300 w-5 h-5 border rounded-full cursor-pointer":"p-2 bg-blue-300 w-5 h-5 rounded-full cursor-pointer"}></div>
                </div>
              </div>
              <div className="mt-5 mb-3 w-full">
                <input value={noteDetails.title} onChange={e=>useNoteDetails({...noteDetails,title:e.target.value})} type="text" placeholder="Title" className="rounded p-3 w-full"/>

              </div>
              <div className=" mb-3 w-full">
                <textarea value={noteDetails.description} onChange={e=>useNoteDetails({...noteDetails,description:e.target.value})} placeholder="Description" rows={5} className="rounded p-3 w-full"/>
              </div>
            
          </div>
        </div>

      </div>
    </div>
  );
}
