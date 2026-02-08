import React from 'react'
import {FaExclamation} from "react-icons/fa"
import { Typography } from '@material-tailwind/react'
const NoView = () => {
  return (
    <Typography variant="h6" className="mt-10 text-pink-900/80 flex items-center gap-4 max-w-[500px]">
        No puedes ver los registros en  esta sección, 
        contacta a un administrador para acceder a esta función
        <FaExclamation/>
    </Typography>
  )
}

export default NoView
