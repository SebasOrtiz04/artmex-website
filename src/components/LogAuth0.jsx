import React from 'react'
import {useAuth0} from "@auth0/auth0-react"



export default function LogAuth0() {

    const{logout} = useAuth0()
  return (
    <button 
    onClick={()=>logout()} 
    className="bg-white text-gray-800 active:bg-gray-100 text-xs font-bold uppercase px-4 py-2 rounded shadow hover:shadow-md outline-none focus:outline-none lg:mr-1 lg:mb-0 ml-3 mb-3"
    type="button"
    style={{ transition: "all 0.15s ease 0s" }}>
         <i className="fas fa-blog" /> Log Out
    </button>
  )
}
