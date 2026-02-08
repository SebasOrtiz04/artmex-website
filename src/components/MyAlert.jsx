import {useState, useEffect} from 'react'

import {
    Alert, Typography
} from '@material-tailwind/react'

const MyAlert = (props) => {

  const [start, setStart] = useState(false);

  const [position, setPosition] = useState('top-[-100px]')

  useEffect(()=>{
    
    if(start){
      setPosition('top-0');
      setTimeout(()=>{
        setPosition('top-[-100px]');
        setStart(false);
      },[5000])
    }

    

  },[start])

  const [lastMsg, setLastMSg] = useState('');

  useEffect(()=>{

    setLastMSg(props.msg);

  },[props])
  
  return (

    <Alert color="orange" variant="ghost" 
    className={`fixed left-0  ${props.err ? "bg-red-600" :"bg-gray-50"} rounded-none
    transition-all duration-700 ${position}`}>

        <Typography variant="h6" color={ props.err ? "white" : "green"}>
          {props.msg}
        </Typography>

    </Alert>
  )
}

export default MyAlert
