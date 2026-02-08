import React from 'react'
import { Typography } from '@material-tailwind/react'
import {FaExclamation} from "react-icons/fa"
const NoCreate = () => {
  return (
    <Typography variant="h6" className="text-pink-900/80 flex items-center gap-4 max-w-[500px]">
        No puedes generar creaciones en  esta sección, 
        contacta a un administrador para acceder a esta función
        <FaExclamation/>
    </Typography>
  )
}

export default NoCreate
