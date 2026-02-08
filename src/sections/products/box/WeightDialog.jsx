import { emptyWeigh, getWeigh, resetWeigh } from "@/redux/actions/weigh/weighActions"
import { Button, Dialog, DialogBody, DialogFooter, DialogHeader } from "@material-tailwind/react"
import PropTypes from "prop-types"
import { useEffect, useState } from "react"
import { FaCheck } from "react-icons/fa"
import { useDispatch, useSelector } from "react-redux"

const WeightDialog = ({handleOpen,open, setOpen, box, setBox}) => {
  
    const dispatch = useDispatch();
    const languaje = useSelector(state => state.languaje)
    const weigh = useSelector(state => state.currentWeigh);
  
    const [instruccions, setInstruccions] = useState('');
    const [bodyDialog, setBodyDialog] = useState('');
    const [process, setProcess] = useState(false);
    const [intervalId, setIntervalId] = useState(null);
    const [intervalCount, setIntervalCount] = useState(0);

    const handleCount = () =>{
      
        const time = setInterval(() => {
          
          dispatch(getWeigh({"name":'WEIGHTER0'}))
          
        }, 500);
  
        setIntervalId(time);
    }

      const handleResetWeigh = () => {
        dispatch(resetWeigh({"name":'WEIGHTER0'}))
      }

    //Al cambiar el pesado actual
    useEffect(()=>{
      
      if(weigh.status ){
        if(weigh.status==="Orden de pesado correcta"){
          setBodyDialog(weigh.status)
          setInstruccions(
            <div className="flex flex-col items-center gap-4 my-5">
              <div className="font-semibold text-indigo-900 text-center text-xl">
                { 
                  languaje.value === 'En'
                  ? 'Press the "Print" button on the scale'
                  :'Presione el botón "Print" en la báscula'
                }
              </div>
              <div className='bg-green-500 w-40 h-28 rounded-xl border-black border-[8px] 
              flex items-center justify-center text-black font-black text-3xl animate-pulse'
              >
                PRINT
              </div>
            </div>
          )
          setProcess(true)

          if(intervalCount===0){
            handleCount()
            setIntervalCount(1)
          }
          handleOpen()
        } else if(weigh.status==="Orden de pesado finalizada"){
          setOpen(false)
          setProcess(false)
          setInstruccions("")
          dispatch(emptyWeigh());
          setIntervalCount(0);
        }

      } else if(weigh.errorDetails){
        setBodyDialog(weigh.errorDetails)
        setProcess(false)
        handleOpen()
      } else if(weigh.state){

        if(weigh.state === 2) {

          handleOption(parseFloat(weigh.value),"height")
          clearInterval(intervalId);
          setIntervalId(null);
          setBodyDialog('');
          setInstruccions(
            <div className="flex flex-col items-center">
              <div className="font-semibold text-indigo-900 text-xl gap-10">
                {
                languaje.value === 'En'
                
                ?
                
                'Data received correctly'
                
                :
                
                'Dato recibido de forma correcta'
                }
              </div>
              <FaCheck className="text-4xl text-green-500 animate-pulse"/>
            </div>
          )
          handleResetWeigh();
        }
      }
    },[weigh])

    let handleOption = (e, propiedad) => {
  
        let newConfig = {
          ...box,
          [propiedad]: e,
        };
    
        setBox(newConfig);
    };

    return (
    <Dialog open={open} size="xl">
        <DialogHeader>
        {languaje.value === 'En' ? 'Order of weighing' : 'Orden de pesado'}
        </DialogHeader>
        <DialogBody divider className='flex flex-col items-center p-4'>
        {bodyDialog}
        {
            process ? 
            <div className='flex flex-col p-4 items-center gap-3 text-center'>
            
            {instruccions}

            </div> : ''
        }

        </DialogBody>
        <DialogFooter>
        {
            process ? '': 
            <Button variant="gradient" color="green" onClick={handleOpen}>
            <span>{languaje.value === 'En' ? 'Acept' : 'Aceptar'}</span>
            </Button> 
        }
        
        </DialogFooter>
    </Dialog>
  )
}

WeightDialog.propTypes = {
    handleOpen: PropTypes.func.isRequired,
    open: PropTypes.bool.isRequired,
    box: PropTypes.object.isRequired,
    setOpen: PropTypes.func.isRequired,
    setBox: PropTypes.func.isRequired,
}

export default WeightDialog
