import { Textarea, Typography } from "@material-tailwind/react"
import PropTypes from "prop-types"
import { useSelector } from "react-redux"

const BoxComments = ({box, validated, handlerInputText}) => {

    const languaje = useSelector(state => state.languaje)
  
    return (
    <fieldset>
        <legend className="text-indigo-900 w-full mb-4">
        {languaje.value === 'En' ? 'Details' : 'Detalles'}
        </legend>

        <div  className="flex flex-col items-center md:flex-row justify-center gap-2 md:justify-start lg:gap-10">

            <div className="flex w-full md:w-2/5 mb-5 justify-  flex-col items-center gap-4">
                
                <div className="flex flex-col w-full">
                <Textarea label={languaje.value === 'En' ? 'Comments' : 'Comentarios'} size="lg"
                    name="detailOrder" success={validated.detailOrder && box.detailOrder !== ""} error={!validated.detailOrder}
                    value={box.detailOrder} onChange={e=>handlerInputText(e)}
                />
                {
                    !validated?.detailOrder
                    &&(
                        <Typography color="red" variant="small">
                            {
                                languaje.value === 'En'
                                ? 'The remark can have uppercase letters, lowercase letters and numbers'
                                : 'La observación puede tener Letras mayúsculas, minúculas y números'
                            }
                        </Typography>
                    )
                }
                </div>
            </div>
            </div>
    </fieldset>
  )
}

BoxComments.propTypes = {
    box: PropTypes.object.isRequired,
    validated: PropTypes.object.isRequired,
    handlerInputText: PropTypes.func.isRequired,
}

export default BoxComments
