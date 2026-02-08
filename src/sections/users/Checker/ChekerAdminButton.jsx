import { Typography } from '@material-tailwind/react'
import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import {FaCog} from "react-icons/fa"

const ChekerAdminButton = () => {
    const login = useSelector(state => state.login)
    const languaje = useSelector( state => state.languaje)

    if(!login?.permission?.editUsers) return null;

  return (
      login?.permission?.editUsers
      &&(
        <Link to="/admin/checks">
          <Typography className="text-lg font-semibold hover:text-pink-900/70 hover:scale-105 transition-all duration-200 text-indigo-900/70 flex items-center justify-center gap-2">
            { languaje.value === "En" ? "Settings" : "Ajustes"}
            <FaCog/>
          </Typography>
        </Link>
      ) 
  )
}

export default ChekerAdminButton