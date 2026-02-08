import React from 'react'

import {
    Dialog,
    DialogHeader,
    DialogBody,
    DialogFooter,
    Typography,
    Button
} from "@material-tailwind/react"
const DialogConfirmProducts = (props) => {

  return (
        
        <Dialog open={props.open} handler={props.handlerOpen} size="xxl">

          {/* Encabezado del dialogo */}
          <DialogHeader className='text-md'>
            Confirmar {props.name}
          </DialogHeader>

          {/* Cuerpo del dialogo */}
          <DialogBody divider className='flex flex-col items-center gap-3 text-center'>

            <div className='w-2/3 overflow-scroll my-5 py-4 max-h-[50vh]'>

              {/* titulo confirmación de cajas */}
              <Typography variant="paragraph" className="text-indigo-700 text-left">
                Confirmación Productos
              </Typography>

              {/* Tabla de confirmación cajas */}
              <table className="w-full table-fixed text-left">

                {/* Encabezado de tabla */}
                <thead>

                  {/* Fila del encabezado */}
                  <tr>
                      
                      {/* Seitera el array con los titulos */}
                      {["Producto","Cantidad"].map((el,key) => (
                        <th className="border-b border-blue-gray-50 
                        py-3 px-5 text-left" key={key}
                        >
                            <Typography className="text-[11px] font-bold uppercase
                            text-blue-gray-400" variant="small"
                            >
                              {el}
                            </Typography>
                        </th>
                      ))}
                  </tr>
                </thead>
                
                {/* Cuerpo de la tabla */}
                <tbody>
                  
                  {
                  props.boxes.map(({name, ammount}, key) => {
                                   
                    const className = `py-3 px-5 ${
                      key === props.boxes.length - 1
                      ? ""
                      : "border-b border-blue-gray-50"
                    }`;

                    return (
                      
                      // fila de caja
                      <tr key={key}>
                        
                        {/* Campo Id y nombre */}
                        <td className={className}>
                          
                          <div className="flex flex-col items-start justify-center">
                            
                            <Typography variant="small"
                            className="font-semibold text-indigo-900"
                            >
                              {name}
                            </Typography>
                            
                          </div>
                        </td>

                        {/* Campo peso */}
                        <td className={className}>
                          <Typography className=" text-indigo-900 font-medium uppercase">
                            {ammount} 
                          </Typography>
                        </td>

                      </tr>
                    );
                  })}
                </tbody>
              </table>

            </div>

          </DialogBody>

          {/* Footer del dialogo */}
          <DialogFooter className='flex flex-col gap-4 md:gap-2 items-end justify-end'>

            <Button onClick={props.handlerOpen} variant="outlined"
            className='text-pink-700 border-pink-700' color='transparent'
            >
            
              <span>
                Revisar Productos
              </span>

            </Button>

            <Button onClick={props.handlerCreate} variant="text"
            color="indigo" className='text-indigo-900'
            >
              <span>
                Crear {props.name}
              </span>

            </Button>

          </DialogFooter>
        </Dialog>
  )
}

export default DialogConfirmProducts
