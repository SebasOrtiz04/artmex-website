//Importamos los hooks
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

//Importo las action creates
import { getAllDescargas } from '@/redux/actions/traspaleos/traspaleosActions';

//Importamos los componentes de material tailwind
import styles from '@/helpers/styles';
import {
    Button,
    Dialog,
    DialogBody,
    DialogFooter,
    DialogHeader,
    Typography,
} from '@material-tailwind/react';
import PropTypes from 'prop-types';

const BoxDetail = (props) => {

    //Se declara el dispatch
    const dispatch = useDispatch();

    //Se asignan los estados de redux
    const loading = useSelector(state => state.loading);
    const createdDescarga = useSelector(state => state.createdDescarga);
    const languaje = useSelector(state => state.languaje);

    const [enviado, setEnviado] = useState(false);
    const [detalles, setDetalles] = useState([]);

    useEffect(() => {

        if (enviado && !loading && createdDescarga.message) {
            handlerClose();

            setEnviado(false);

            dispatch(getAllDescargas({}));

        }

    }, [loading, createdDescarga, enviado])




    useEffect(() => {

        if (props.obj.id) {

            const date = new Date(props.obj.date)

            setDetalles([
                {
                    label: languaje.value === 'En' ? '' : 'Fecha Caja',
                    value:
                        props.obj.date
                            ? `${date.getDate()} / ${date.getMonth() + 1} / ${date.getFullYear()}`
                            : alt,
                    type: 'text'
                },
                {
                    label: languaje.value === 'En' ? '' : 'Hora Caja',
                    value:
                        props.obj.date
                            ? `${date.getHours()}:${date.getMinutes()}`
                            : alt,
                    type: 'text'
                },
                {
                    label: languaje.value === 'En' ? 'Pallet' : 'Tarima',
                    value: props.obj.TarimaId ? props.obj.TarimaId : alt,
                    type: 'text'
                },
                {
                    label: languaje.value === 'En' ? 'User' : 'Usuario',
                    value: props.obj.User ? props.obj.User.firstName : alt,
                    type: 'text'
                },
                {
                    label: languaje.value === 'En' ? 'Warehouse' : 'Almacen',
                    value: props.obj.Substore ? `STO${props.obj.Substore.Store.id}` : alt,
                    type: 'text'
                },
                {
                    label: languaje.value === 'En' ? 'Warehouse Name' : 'Nombre Almacen',
                    value: props.obj.Substore ? `${props.obj.Substore.Store.name}` : alt,
                    type: 'text'
                },
                {
                    label: languaje.value === 'En' ? 'Room' : 'Subalmacen',
                    value: props.obj.Substore ? `SST${props.obj.Substore.id}` : alt,
                    type: 'text'
                },
                {
                    label: languaje.value === 'En' ? 'Room Name' : 'Nombre Subalmacen',
                    value: props.obj.Substore ? `${props.obj.Substore.name}` : alt,
                    type: 'text'
                },
                {
                    label: languaje.value === 'En' ? 'MXN Cost' : 'Costo MXN',
                    value: props.obj.cost && props.obj.cost !== 0 ? `$${props.obj.cost} MXN` : alt,
                    type: 'text'
                },
                {
                    label: languaje.value === 'En' ? 'USD Cost' : 'Costo USD',
                    value: props.obj.dollarCost && props.obj.dollarCost !== 0 ? `$${props.obj.dollarCost} USD` : alt,
                    type: 'text'
                },
                {
                    label: languaje.value === 'En' ? 'Weight' : 'Peso',
                    value: props.obj.height ? `${props.obj.height} kg` : alt,
                    type: 'text'
                },
                {
                    label: languaje.value === 'En' ? 'Label' : 'Etiqueta',
                    value: props.obj.isImpress === "pending" ? `Pendiente` : 'Impresa',
                    type: 'text'
                },
                {
                    label: languaje.value === 'En' ? 'Scann' : 'Escaneo',
                    value: props.obj.isScaned === "pending" ? `Pendiente` : 'Escaneado',
                    type: 'text'
                },
                {
                    label: languaje.value === 'En' ? 'Reprint' : 'Reimpresiones',
                    value: props.obj.reimpressionAmmount ? `${props.obj.reimpressionAmmount} kg` : 0,
                    type: 'text'
                },

            ])
        }


    }, [props])

    const handlerClose = () => props.handlerOpen();

    const alt = "No asignado"
    const contenedorStyle = `w-full sm:w-[45%] lg:w-[30%] 2xl:w-1/5`;
    const parametrosStyle = `w-full text-left text-indigo-900/70 uppercase`;
    const nombreParametroStyle = `w-full text-left p-0 text-gray-600/90`;

    return (

        //Contenedor principal
        <main>

            {/* Formulario dialogo */}
            <Dialog open={props.open} className='z-50 md:w-1/2 max-h-[90vh] overflow-y-scroll' size='xxl'>


                {/* Encabezado del dialogo */}
                <DialogHeader>

                    <Typography variant="h4" className="text-indigo-900/80">
                        Detalle BOX{props.obj.id}
                    </Typography>

                </DialogHeader>

                {/* Cuerpo del dialogo */}
                <DialogBody divider className={styles.detailBody}>

                    {/* Contenedor del formulario */}
                    <div className='w-full'>

                        <Typography variant="h5" className="text-pink-700 text-left w-full">
                            Art•Mex Imports Corp
                        </Typography>

                        <article className="w-full my-5 flex flex-wrap gap-2 justify-left">

                            {
                                detalles.map(({ label, value }, key) => (
                                    <div key={key} className={contenedorStyle}>
                                        <Typography className={parametrosStyle} variant="h6">
                                            {value}
                                        </Typography>

                                        <Typography className={nombreParametroStyle} variant="small">
                                            {label}.
                                        </Typography>
                                    </div>
                                ))
                            }



                            <div className={`${contenedorStyle}`}>
                                <Typography className={parametrosStyle} variant="paragraph">
                                    Descripcion:
                                </Typography>

                                <Typography className={nombreParametroStyle} variant="small">
                                    {props.obj.detailOrder ? props.obj.detailOrder : alt}
                                </Typography>
                            </div>

                        </article>

                        <article className="w-full">
                            <Typography variant="h6" className="mb-3 w-full text-left text-indigo-900/80">
                                Lista de Productos
                            </Typography>
                            <ul className="flex w-full items-start justify center flex-wrap gap-6">
                                {
                                    props.obj.Boxammounts
                                        ?
                                        props.obj.Boxammounts.map(({ Product, ammount }, key) => (
                                            <li key={key} className="flex items-center gap-2 p-4 bg-indigo-500/5 rounded-md shadow-lg">

                                                <div className={`w-20 h-20`}>
                                                    <img src={Product.imageProduct} alt={Product.name.replaceAll("@", " ")} />
                                                </div>

                                                <div className="flex items-center gap-2">
                                                    <Typography className={parametrosStyle} variant="h6">
                                                        {`${key + 1}. ${Product.name.replaceAll("@", " ")}`}
                                                    </Typography>

                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Typography className={nombreParametroStyle} variant="small">
                                                        Cantidad:
                                                    </Typography>

                                                    <Typography className={parametrosStyle} variant="h6">
                                                        {ammount}
                                                    </Typography>
                                                </div>

                                            </li>
                                        ))
                                        : ('')
                                }
                            </ul>
                        </article>



                    </div>

                </DialogBody>

                {/* Footer del dialogo */}
                <DialogFooter className='flex flex-col gap-4 md:gap-2 items-end justify-end'>

                    <Button onClick={handlerClose} variant="outlined"
                        className='text-pink-700 border-pink-700' color='transparent'
                    >

                        <span>
                            Salir
                        </span>

                    </Button>

                </DialogFooter>
            </Dialog>
        </main>
    )
}

BoxDetail.propTypes = {
    obj: PropTypes.object,
    open: PropTypes.bool,
    handlerOpen: PropTypes.func
}

export default BoxDetail
