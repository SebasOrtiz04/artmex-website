import React,{ useEffect } from 'react'
import {Link} from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { getAllUsers, getUserBydId } from '../redux/actions/users/userActions'
import { useInView } from 'react-intersection-observer';
import {Typography} from "@material-tailwind/react";

import { FaUserClock} from "react-icons/fa"

import FormReports from '../components/FormReports';
import Derechos from '../components/Derechos';

const StartView = () => {

  const dispatch = useDispatch()

useEffect(()=>{
  dispatch(getAllUsers())
  dispatch(getUserBydId(1))  
},[])


const [ref, inView] = useInView({
    triggerOnce: true,
  });

return (

  <section ref={ref} className={`flex min-h-full flex-col items-center gap-4
  transition-all duration-1000 justify-start 
    ${ inView ? 'opacity-100 ' : 'opacity-0 translate-y-32'}`}
    >

    <header className='w-[95%] flex flex-col items-center '>

      <div className="w-24 h-24 bg-contain opacity-60 bg-center bg-no-repeat"
      style={{
        backgroundImage:
          'url("../img/logo.png")'
      }}/>

      <Typography className="text-gray-500/50 text-center font-bold text-2xl flex flex-col">
        ERP
        <span>
          Art•Mex Imports Corp
        </span> 
      </Typography>
    </header>

    <div className='w-full flex items-center justify-center'>
      <Link to="/admin/checador">
        <Typography className="flex flex-col items-center justify-center gap-2 rounded-full p-4 bg-indigo-900/80 text-gray-300 text-3xl">
          <FaUserClock/>
        </Typography>
      </Link>
    </div>

    <div className=" flex flex-col sm:flex-row items-center gap-4 opacity-80">

    <FormReports/>


    </div>

    <Derechos/>

  </section>

);
}

export default StartView
