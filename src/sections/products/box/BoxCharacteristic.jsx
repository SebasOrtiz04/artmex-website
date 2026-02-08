import { Button, Input, Typography } from "@material-tailwind/react"
import PropTypes from "prop-types"
import { useSelector } from "react-redux"

const BoxCharacteristic = ({
    box,
    validated,
    handlerInputText,
    handleSetWeigh
}) => {

    const languaje = useSelector(state => state.languaje)
  
    return (
                  <fieldset>
                      <legend className="text-indigo-900 w-full mb-4">
                        {languaje.value === 'En' ? 'Characteristics' : 'Caracteristicas'}
                      </legend>

                        <div className="flex flex-col items-center md:flex-row justify-center gap-2 lg:justify-start lg:items-baseline lg:gap-10">
                            <div className="flex w-full md:w-1/2 lg:w-2/5 mb-5 justify-betwen flex-col items-center gap-4">
                            <div className="flex flex-col w-full">
                                <div className="w-full flex items-center gap-2">
                                  <Input size="lg" label={languaje.value === 'En' ? 'Length' : 'Largo'} color="indigo" 
                                  name="large" success={validated.large} error={!validated.large}
                                  value={box.large} onChange={e=>handlerInputText(e)}
                                  />  
                                  cm
                                </div>
                                {
                                  !validated.large &&
                                    <Typography color="red" variant="small">
                                      {
                                      languaje.value === 'En'
                                      
                                      ?
                                      
                                      'The length of the box is mandatory and must be a decimal number with two decimal places'
                                      
                                      :
                                      
                                      'El largo de la caja es obligatorio y debe ser un número entero'
                                      }
                                    </Typography>
                          
                                }
                              </div>

                              <div className="flex flex-col w-full">
                                <div className="w-full flex items-center gap-2">
                                  <Input size="lg" label={languaje.value === 'En' ? 'Width' : 'Ancho'} color="indigo" 
                                  name="wide" success={validated.wide} error={!validated.wide}
                                  value={box.wide} onChange={e=> handlerInputText(e)}
                                  /> 
                                  cm
                                </div>
                                {
                                  !validated?.wide
                                  && (
                                    <Typography color="red" variant="small">
                                      {
                                        languaje.value === 'En'
                                        ? 'The width of the box is required and must be a decimal number with two decimal places'
                                        : 'El ancho de la caja es obligatorio y debe ser un número entero'
                                      }
                                    </Typography>
                                  )
                                }
                              </div>

                            </div>

                            <div className="flex w-full  md:w-1/2 lg:w-2/5 mb-5 justify-between flex-col items-center gap-4">



                              <div className="flex flex-col w-full">
                                <div className="w-full flex items-center gap-2">
                                  <Input size="lg" label={languaje.value === 'En' ? 'High' : 'Alto'} success={validated.high}
                                  name="high" error={!validated.high}               
                                  value={box.high} onChange={e=>handlerInputText(e)}
                                  />
                                  cm
                                </div>
                                {
                                  validated.high
                                  ?('')
                                  :(
                                    <Typography color="red" variant="small">
                                      {
                                      languaje.value === 'En'
                                      
                                      ?
                                      
                                      'The height of the box is required and must be a decimal number with two decimal places'
                                      
                                      :
                                      
                                      'El alto de la caja es obligatorio y debe ser un número entero'
                                      }
                                    </Typography>
                                  )
                                }
                              </div>


                              {/* <div className="flex flex-col w-full">
                                <div className="w-full flex items-center gap-2">
                                  <Input size="lg" label="Peso" color="indigo" 
                                  name="height" success={validated.height} error={!validated.height}
                                  value={box.height} onChange={e=>handlerInputText(e)}
                                  />  
                                  cm
                                </div>
                                {
                                  validated.height
                                  ?('')
                                  :(
                                    <Typography color="red" variant="small">
                                      El Peso de la caja es obligatorio y debe ser un número decimal
                                    </Typography>
                                  )
                                }
                              </div>  */}

                              <div className="flex justify-between items-center w-full">
                                <Typography color={`${box.height === "" ? "red" : ""}`}>
                                    {languaje.value === 'En' ? 'Weight' : 'Peso'}:
                                     
                                    {box.height === "" ? languaje.value === 'En' ? 'The product has not been weighed' : 'No se ha pesado el producto' : `${box.height} Kg`}
                                </Typography>
                                <Button
                                className="mt-6 bg-indigo-900 text-indigo-50 
                                hover:bg-pink-900 hover:text-pink-50
                                transition-all duration-300"
                                onClick={handleSetWeigh}
                                >
                                    {languaje.value === 'En' ? 'Weigh' : 'Pesar'}
                                </Button>
                              </div>
                            </div>
                          </div>
                    </fieldset>
  )
}

BoxCharacteristic.propTypes = {
    box: PropTypes.object.isRequired,
    validated: PropTypes.object.isRequired,
    handlerInputText: PropTypes.func.isRequired,
    handleSetWeigh: PropTypes.func.isRequired,
}

export default BoxCharacteristic
