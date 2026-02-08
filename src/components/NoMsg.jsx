import React from 'react'
import { Typography } from '@material-tailwind/react'
import {FaExclamation} from 'react-icons/fa'
const NoMsg = props => {
  return (
    <Typography variant="h6" className="text-pink-900/80 flex items-center gap-2 max-w-[500px]">
        {props.msg}
        <FaExclamation/>
    </Typography>
  )
}

export default NoMsg
