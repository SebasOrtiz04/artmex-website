import PropTypes from 'prop-types'
import React from 'react'

import { FaPlusSquare} from "react-icons/fa"

const AddButton = (props) => {
  return (
            <div className="w-full lg:hidden py-2 my-2 flex items-center justify-end">
              <FaPlusSquare className='text-pink-700 text-2xl 
              hover:cursor-pointer hover:text-indigo-700 hover:rotate-180
              transition-all duration-300'
              onClick={props.add}
              title="Añadir producto"
              />
            </div>
  )
}

AddButton.propTypes = {
  add: PropTypes.func.isRequired,
}

export default AddButton
