import { useSelector } from 'react-redux';

import {
  Chip,
  Typography
} from '@material-tailwind/react';

import PropTypes from 'prop-types';
import {
  FaCheckCircle
} from 'react-icons/fa';

const BoxesTarimaTable = ({boxes,handleDeleteBox}) => {

const languaje = useSelector(state => state.languaje);
  return (
<div className="overflow-x-scroll">
                        <table className="w-full min-w-[640px] table-auto">
                                <thead>
                                <tr>
                                    {[
                                        "",
                                        "",
                                        languaje.value === 'En' ? 'Box' : 'Caja', 
                                        languaje.value === 'En' ? 'Weight' : 'Pes', 
                                        languaje.value === 'En' ? 'Products' : 'Productos',
                                        ""
                                    ].map((el,key) => (
                                    <th
                                        key={key}
                                        className="border-b border-blue-gray-50 py-3 px-5 text-left"
                                    >
                                        <Typography
                                        variant="small"
                                        className="text-[11px] font-bold uppercase text-blue-gray-400"
                                        >
                                        {el}
                                        </Typography>
                                    </th>
                                    ))}
                                </tr>
                                </thead>
                                <tbody>
                                {
                                
                                boxes
                                &&
                                boxes.map(
                                    ({id,User,height,Boxammounts}, key) => {
                                    const className = `py-3 px-5 text-center${
                                        key === boxes - 1
                                        ? "border-b border-blue-gray-50 text-center"
                                        : ""
                                    }`;

                                    return (
                                        <tr key={id} className={` ${!key ? "bg-green-600/10" : ""}`}>

                                          <td className={`${className} `}>

                                            <FaCheckCircle className="text-green-500/90 text-lg" />
                                          </td>
                                          <td className={`${className} `}>
                                            {
                                              Boxammounts[0].Product

                                              ?

                                              <img src={Boxammounts[0].Product.imageProduct}
                                              alt={Boxammounts[0].Product.name} loading='lazy'
                                              className="w-14 h-14" />

                                              :

                                              ""
                                            }
                                          </td>


                                        <td className={`${className} `}>
                                            <div className="flex items-center gap-4">

                                            <div>
                                                <Typography
                                                variant="small"
                                                color="blue-gray"
                                                className="font-semibold"
                                                >
                                                BOX{id}
                                                </Typography>
                                                <Typography className="text-xs font-normal capitalize text-blue-gray-500">
                                                {User.firstName}
                                                </Typography>
                                            </div>
                                            </div>
                                        </td>
                                        <td className={className}>
                                        <Typography
                                            className=" text-indigo-900 uppercase"
                                            >
                                            {height} Kg
                                            </Typography>
                                        </td>
                                        <td className={className}>
                                          {
                                            Boxammounts.map(({Product,},key)=>(
                                              <Typography key={key} className=" text-indigo-900 text-xs"
                                                >
                                                #{Product.id} {Product.name.replaceAll("@"," ")}
                                              </Typography>
                                            ))
                                          }

                                        </td>
                                        <td className={`hover:cursor-pointer ${className}`}>
                                          <Chip color="red" value={languaje.value === 'En' ? 'Delete' : 'Eliminar'}
                                          onClick={()=>handleDeleteBox(key)}
                                          />
                                        </td>
                                        </tr>
                                    );
                                    }
                                )}
                                </tbody>
                            </table>
                        </div>
  )
}

BoxesTarimaTable.propTypes = {
  boxes: PropTypes.array.isRequired,
  handleDeleteBox: PropTypes.func.isRequired,
  tarima: PropTypes.object.isRequired,
}

export default BoxesTarimaTable
