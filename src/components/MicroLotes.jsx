import {useState, useEffect} from 'react'

import {
    Card,
    CardBody,
    Typography
  } from "@material-tailwind/react";

  import {FaTimes} from "react-icons/fa";

const MicroLotes = (props) => {

    const [visible, setVisible] = useState(false)
    
    useEffect(()=>{
        setVisible(true)
    },[])
    
    const ocultar = (e=>{
        setVisible(false)
        setTimeout(()=>{
            props.hide()
        },1200)
    })

  return (
    <div className={`absolute w-2/3 lg:w-1/5 z-30 right-0 top-0  h-screen
    flex items-center overflow-hidden
    transition-all  duration-1000 ease-out
    ${visible ? 'opacity-100' : 'opacity-0'}`}>
        <Card className="h-5/6 w-full overflow-y-hidden flex flex-col justify-start border border-gray-500">
                
                <div className="mt-3 ml-5 text-gray-400 
                hover:text-pink-700 hover:cursor-pointer transition-all duration-300
                hover:animate-pulse"
                onClick={e=>ocultar()}>:
                    <FaTimes/>
                </div>

                <Typography variant="h6" className="text-indigo-700 mt-3 ml-5">
                    Lote no.{props.lote.id}
                </Typography>
                
            <CardBody className="overflow-y-scroll">
                {props.lote.MicroLots.map((element, id)=>{
                    return(
                        <div>
                        <Typography className="text-gray-300">
                            {id + 1}
                        </Typography>
                        <div className="border-t border-t-gray-300 p">
                            <ul>
                                <li className="flex justify-left">
                                <Typography className="text-indigo-900">
                                    Artesano: {' '}
                                </Typography>                    
                                <Typography className="text-indigo-700 font-bold">
                                    {element.Artisan.firstName}
                                </Typography>
                                </li>
                                <li className="flex justify-left">
                                <Typography className="text-indigo-900">
                                    Producto: {' '}
                                </Typography>                    
                                <Typography className="text-indigo-700 font-bold">
                                    {element.Product.name}
                                </Typography>
                                </li>
                                <li className="flex justify-left">
                                <Typography className="text-indigo-900">
                                    Cajas: {' '}
                                </Typography>                    
                                <Typography className="text-indigo-700 font-bold">
                                    {element.Box.ammount}
                                </Typography>
                                </li>
                                <li className="flex justify-left">
                                <Typography className="text-indigo-900">
                                    Productos: {' '}
                                </Typography>                    
                                <Typography className="text-indigo-700 font-bold">
                                    {element.productMicroLotAmmount}
                                </Typography>
                                </li>
                                <li className="flex justify-left">
                                <Typography className="text-indigo-900">
                                    Costo Total: {' '}
                                </Typography>                    
                                <Typography className="text-indigo-700 font-bold">
                                    ${element.adquisitionCost}
                                </Typography>
                                </li>
                            </ul>
                        </div>
                    </div>
                    )
                })}

            </CardBody>
        </Card>

    </div>
  )
}

export default MicroLotes
