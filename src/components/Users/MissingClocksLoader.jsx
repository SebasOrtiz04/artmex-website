import { Chip } from '@material-tailwind/react'
import PropTypes from 'prop-types'

const MissingClocksLoader = ({length}) => {
  return (
        <div className='animate-pulse flex gap-5' >
            {
                [...Array(length ?? 5)].map((_, key) => (
                    <Chip key={key} className="h-8 w-20 min-w-32 bg-indigo-900/30 shadow-none hover:shadow-none"  value="&nbsp;" />
                ))
            }
        </div>
  )
}

MissingClocksLoader.propTypes = {
    length: PropTypes.number
}

export default MissingClocksLoader