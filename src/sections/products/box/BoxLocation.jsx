import ReactSelect from "@/components/Helpers/ReactSelect"
import { Typography } from "@material-tailwind/react"
import PropTypes from "prop-types"
import { useSelector } from "react-redux"

const BoxLocation = ({box, setBox, stores, validated}) => {

    const languaje = useSelector(state => state.languaje)

  return (
                    <fieldset>
                      <legend className="text-indigo-900 w-full mb-4">
                        {languaje.value === 'En' ? 'Location' : 'Ubicación'}
                      </legend>

                        <div className="flex flex-col items-center md:flex-row justify-center gap-2 md:justify-start lg:items-baseline lg:gap-10">
                            <div className="flex w-full md:w-2/5 mb-5 justify-betwen flex-col items-center">

                                  <ReactSelect
                                  options={stores.map((el,index) => ({...el,key:index}))}
                                  optionValue='key'
                                  placeholder={{
                                    en:'Warehouse',
                                    es:'Almacén'
                                  }}
                                  form={box}
                                  setForm={setBox}
                                  target='storeId'
                                  error={!validated.substoreId}
                                  success={validated.substoreId}
                                  />

                                  {
                                  !validated.substoreId &&
                                    <Typography color="red" variant="small">
                                        {
                                            languaje.value === 'En'
                                            ? 'It is mandatory to select the location of the box'
                                            : 'Es obligatorio seleccionar la ubicación de la caja'
                                        }
                                    </Typography>
                        
                                }

                            </div>

                            <div className="flex w-full md:w-2/5 mb-5 justify-betwen flex-col items-center">

                                  <ReactSelect
                                  options={typeof box.storeId === 'number' ? stores[parseInt(box.storeId)].Substores : []}
                                  placeholder={{
                                    en:'Room',
                                    es:'Sub-Almacen'
                                  }}
                                  form={box}
                                  setForm={setBox}
                                  target='substoreId'
                                  error={!validated.substoreId}
                                  success={validated.substoreId}
                                  />

                                  {
                                  !validated.substoreId&&
                                    <Typography color="red" variant="small">
                                      {
                                        languaje.value === 'En'
                                        ? 'It is mandatory to select the location of the box'
                                        : 'Es obligatorio seleccionar la ubicación de la caja'
                                      }
                                    </Typography>
                                  
                                }
                            </div>
                          </div>
                    </fieldset>
  )
}

BoxLocation.propTypes = {
    box: PropTypes.object.isRequired,
    setBox: PropTypes.func.isRequired,
    stores: PropTypes.array.isRequired,
    validated: PropTypes.object.isRequired,
}

export default BoxLocation
