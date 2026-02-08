import { Card, Typography } from "@material-tailwind/react";
import PropTypes from "prop-types";
import { useSelector } from "react-redux";

const ResumeBoxCard = ({box, nameList}) => {
  
  const languaje = useSelector(state => state.languaje)

  return (
    <Card className="gray-50 px-5 py-5 mb-5 lg:fixed lg:right-5 lg:top-40 lg:z-10" shadow={true}>
        <Typography variant="h5" className="text-pink-700 w-1/2">
        {languaje.value === 'En' ? 'Box Resume' : 'Resumen de Caja'}
        </Typography>

        <div className="border-b border-b-gray-300">

        {box?.products?.map(({id,ammount},key)=>(
            <div key={key}>
            <Typography className="text-indigo-900 font-semibold">
                {id ? nameList.find(producto=>producto.id===id).name.replaceAll("@"," ") : ''}
            </Typography>
            <Typography  className="text-indigo-700">
                {ammount} {languaje.value === 'En' ? 'Pieces' : 'piezas'}
            </Typography>
            </div>

        ))}
        <Typography variant="h6" className="text-indigo-900">
            {languaje.value === 'En' ? 'Total Pieces' : 'Piezas totales'}
        </Typography>
        <Typography variant="h6" className="text-indigo-700">
            {box.totalProduct ||'0'}
        </Typography>
        </div>

    </Card>
  )
}

ResumeBoxCard.propTypes = {
  box: PropTypes.object.isRequired,
  nameList: PropTypes.array.isRequired,
}

export default ResumeBoxCard;