import { Typography } from '@material-tailwind/react'
import React from 'react'
import { useSelector } from 'react-redux'
import ChekerAdminButton from './ChekerAdminButton'

const CheckerHeader = () => {

    const languaje = useSelector( state => state.languaje)

  return (
    <header className='w-[95%] flex flex-row items-center gap-5'>
      <div className="w-12 h-12 bg-contain opacity-60 bg-center bg-no-repeat" style={{backgroundImage:'url("../img/logo.png")'}}/>
      <Typography className="text-gray-800/80 text-center font-bold text-xl ">
      { languaje.value === "En" ? "CheckerView " : "Checador "}
        <span>
          Art•Mex Imports Corp
        </span> 
      </Typography>
      <ChekerAdminButton/>
    </header>
  )
}

export default CheckerHeader