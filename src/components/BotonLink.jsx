import {Link} from 'react-router-dom'
import propTypes from 'prop-types'

const BotonLink = ({ruta, etiqueta}) => {

    return (
    <Link
    to={ruta} 
    className="bg-indigo-900 text-indigo-50 w-1/2 lg:w-44 h-10 
    flex justify-center items-center rounded-md 
    transition-all duration-500 ease-in-out shadow-lg
    hover:bg-pink-900 cursor-pointer hover:text-pink-50"
    >
        <h1 className=" font-normal md:text-xl h-fit">
            {etiqueta}
        </h1>

    </Link>
  )
}

BotonLink.propTypes = {
    ruta: propTypes.string.isRequired,
    etiqueta: propTypes.string.isRequired,
}

export default BotonLink
