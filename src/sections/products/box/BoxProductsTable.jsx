import { Chip, Typography } from "@material-tailwind/react";
import PropTypes from "prop-types";
import { FaCheckCircle } from "react-icons/fa";
import { useSelector } from "react-redux";

const BoxProductsTable = ({products, box, setBox}) => {

    const languaje = useSelector(state => state.languaje);

    const handleDeleteBox = (id) => {

        const newArray = [...box.products].filter(product=>product?.id!==id);

        const newConfig = {
            ...box,
            products:newArray
        };

        setBox(newConfig);
    }

  return (
    <div className="overflow-x-scroll">
        <table className="w-full min-w-[640px] table-auto">
            <thead>
                <tr>
                    {[
                        "",
                        "",
                        languaje.value === 'En' ? 'Product' : 'Producto', 
                        languaje.value === 'En' ? 'Ammount per Box' : 'Cantidad por caja',
                        languaje.value === 'En' ? 'Total ammount' : 'Cantidad total',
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
                    products.map(({id,ammount,imageProduct, label}, key) => {
                        
                        const className = `py-3 px-5 text-left ${
                            key === products.length - 1
                            ? "border-b border-blue-gray-50 "
                            : ""
                        }`;

                                    return (
                                        <tr key={id} className={` ${!key ? "bg-green-600/10" : ""}`}>

                                          <td className={`${className} `}>

                                            <FaCheckCircle className="text-green-500/90 text-lg" />
                                          </td>
                                          <td className={`${className} `}>
                                            <img src={imageProduct}
                                              alt={label} loading='lazy'
                                              className="w-14 h-14" />
                                          </td>

                                            <td className={className}>
                                                <Typography
                                                className=" text-indigo-900 uppercase"
                                                >
                                                {label}
                                                </Typography>
                                            </td>
                                            <td className={className}>
                                                <Typography
                                                className=" text-indigo-900 uppercase"
                                                >
                                                {ammount}
                                                </Typography>
                                            </td>
                                            <td className={className}>
                                                <Typography
                                                className=" text-indigo-900 uppercase"
                                                >
                                                {ammount * box.boxToCreate}
                                                </Typography>
                                            </td>
    
                                            <td className={`hover:cursor-pointer ${className}`}>
                                            <Chip color="red" value={languaje.value === 'En' ? 'Delete' : 'Eliminar'}
                                              onClick={()=>handleDeleteBox(id)}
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

BoxProductsTable.propTypes = {
    products: PropTypes.array.isRequired,
    box: PropTypes.object.isRequired,
    setBox: PropTypes.func.isRequired,
}

export default BoxProductsTable
