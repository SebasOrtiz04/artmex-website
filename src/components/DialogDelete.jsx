import React from 'react'
import { useSelector } from 'react-redux'

import {
    Dialog,
    DialogHeader,
    DialogBody,
    DialogFooter,
    Typography,
    Button
} from "@material-tailwind/react"
import PropTypes from 'prop-types';
const DialogDelete = (props) => {

  const languaje = useSelector(state => state.languaje);

  return (
        
        <Dialog open={props.open} handler={props.handlerOpen} size="xxl">

          {/* Encabezado del dialogo */}
          <DialogHeader className='text-md text-indigo-900'>
            {languaje.value === "En" ? "Delete User" : "Eliminar Usuario"}
          </DialogHeader>

          {/* Cuerpo del dialogo */}
          <DialogBody divider className='flex flex-col items-center gap-3 text-center'>

            <div className='w-2/3 overflow-scroll my-5 py-4 max-h-[50vh]'>

              {/* titulo confirmación de cajas */}
              <Typography variant="h6" color="red">

                {
                  languaje.value === "En" 
                  
                  ? 
                  
                  `Are you sure about Delete ${props.label} user?`
                  
                  : 
                  
                  `¿Está seguro de Eliminar al usuario de ${props.label}?`
                }
                
              </Typography>


            </div>

          </DialogBody>

          {/* Footer del dialogo */}
          <DialogFooter className='flex flex-col gap-4 md:gap-2 items-end justify-end'>

            <Button onClick={props.handlerCreate} variant="text"
            color="indigo" className='text-pink-700/80'
            >
              <span>

                {
                  languaje.value === "En"

                  ?

                  `Delete ${props.label}`

                  :

                  `Eliminar a ${props.label}`
                }
                
              </span>

            </Button>

            <Button onClick={props.handlerOpen} variant="outlined"
            className='text-indigo-700 border-indigo-700' color='transparent'
            >
            
              <span>
                {languaje.value === "En" ? "Cancel" : "Cancelar"}
              </span>

            </Button>

          </DialogFooter>
        </Dialog>
  )
}

DialogDelete.propTypes = {
  open: PropTypes.bool.isRequired,
  handlerOpen: PropTypes.func.isRequired,
  handlerCreate: PropTypes.func.isRequired,
  label: PropTypes.string.isRequired
}

export default DialogDelete
