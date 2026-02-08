
//Importamos los hooks
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

//Importamos los helpers de los forms
import {
  handlerReplace
} from '@/helpers/helpersForm';

//Importamos componentes de material tailwind
import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Input,
  Spinner,
  Typography
} from '@material-tailwind/react';

import { allSales } from '@/redux/actions/sales/salesActions';

import { allPays, createPay } from '@/redux/actions/pays/paysActions';
import { actionTypes } from '@/redux/constants/action-types';
import Select from 'react-select';

const FormPagos = () => {

  //Asignamos el dispatch
  const dispatch = useDispatch();

  //Asignamos el estado de redux
  const countries = useSelector(state => state.allCountries);
  const status = useSelector(state => state.status);
  const languaje = useSelector(state => state.languaje);
  const sales = useSelector(state => state.allSales);
  const loading = useSelector(state => state.loading);
  const selectStyle = useSelector(state => state.selectStyle);

  //Se asigna un estado para el estado seleccionado
  const [enviado, setEnviado] = useState(false);
  const [optionsSales, setOptionSales] = useState([]);
  const [selectedSale, setSelectedSale] = useState('');

  //Asignamos un estado para el form
  const [pay, setPay] = useState({
    "date": new Date(),
    "payAmmount": 0,
    "saleId": ""
  });

  //Se despachan los paises
  useEffect(() => {
    dispatch(allSales({}));
  }, []);

  useEffect(() => {


    let newArray = [];

    sales.map(({ id, Client, date, totalCost, Payment }, key) => {

      const formatDate = new Date(date);

      const dateString = `${formatDate.getDate()} / ${formatDate.getMonth() + 1} / ${formatDate.getFullYear()}`

      if (Payment.debtAmmount > 0.5)
        newArray.push({
          value: id,
          label: `#${id} ${dateString} ${Client && Client.tiendaNombre}`,
          total: totalCost,
          debt: Payment && Payment.debtAmmount,
          payed: Payment && Payment.totalAmmountPay,
        })
    })

    setOptionSales(newArray);

  }, [sales])


  const [alert, setAlert] = useState('')

  useEffect(() => {
    if (enviado) {

      if (status >= 200 && status < 400) {
        setPay({
          "date": new Date(),
          "payAmmount": 0,
          "saleId": ""
        });

        setSelectedSale("");

        setAlert(
          <Typography color="green">
            {languaje.value === 'En' ? 'Payment succesfully' : 'Abono agregado correctamente'}
          </Typography>
        )

        dispatch(allSales({}))

        dispatch(allPays({}))

        setEnviado(false);

      }

      if (status >= 400) {
        setAlert(
          <Typography color="green">
            {languaje.value === 'En' ? 'Payment succesfully' : 'Abono agregado correctamente'}
          </Typography>
        )
        setEnviado(false);

      }

    }

  }, [enviado, status]);

  useEffect(() => {

    if (!selectedSale.value) return;

    const newConfig = handlerReplace(pay, 'saleId', selectedSale.value);

    setPay(newConfig);

  }, [selectedSale])

  useEffect(() => {

    if (alert) {
      setTimeout(() => {
        setAlert('')
      }, 5000)
    }

  }, [alert])

  //COMIENZA LÓGICA PARA LA ENTRADA CON ANIMACIÓN----------------------------
  //Se declara un state para setear animación
  const [getIn, setGetIn] = useState(false);

  //Se setea la animación al renderizarse
  useEffect(() => {
    setGetIn(true);
  }, []);

  // Se declara el estilo de entrada
  const style = `opacity-0 transition-all duration-700 ease-in-out ${getIn ? 'opacity-100 ' : 'opacity-0 translate-y-32'}`

  //TERMINA LÓGICA PARA LA ENTRADA CON ANIMACIÓN----------------------------

  const send = () => {
    dispatch({ type: actionTypes.SET_STATUS, payload: 0 });
    dispatch(createPay(pay));
    setEnviado(true)
  }

  return (
    <Card className={` w-full md:w-2/3 lg:w-1/2 ${style}`}>

      <CardHeader floated={false} shadow={false}>
        {/* Titulo del card */}
        <Typography variant="h4" className="text-pink-700">
          Art•Mex Imports Corp
        </Typography>

        {/* Titulo del formulario */}
        <Typography color="gray" className="mt-1 text-indigo-900 font-bold text-lg">
          {languaje.value === 'En' ? 'Payment' : 'Abono'}
        </Typography>
      </CardHeader>

      <CardBody className={`flex flex-col gap-4 items-stretch 2xl:justify-start`}>
        <article >
          <Select options={optionsSales} className={selectStyle} value={selectedSale}
            onChange={e => setSelectedSale(e)} placeholder={languaje.value === 'En' ? 'Select Sale' : 'Seleccione Venta'} id="stores" />
        </article>

        <article className="flex gap-4 md:w-2/3 lg:w-1/2 ">
          <ul className=" w-full">

            <li className="flex items-center justify-start mt-4 gap-2 ">

              <Typography className="text-indigo-900">
                {languaje.value === 'En' ? 'Sale Total' : 'Total Venta'}
              </Typography>

              <Typography variant="h5" className="text-indigo-900">
                {selectedSale.total && selectedSale.total.toFixed(2)}
              </Typography>

              <Typography className="text-indigo-900">
                Usd
              </Typography>
            </li>

            <li className="flex items-center justify-start mt-4 gap-2 ">

              <Typography className="text-indigo-900">
                {languaje.value === 'En' ? 'Debt:' : 'Deuda:'}
              </Typography>

              <Typography variant="h5" className="text-indigo-900">
                {selectedSale.debt && selectedSale.debt.toFixed(2)}
              </Typography>

              <Typography className="text-indigo-900">
                Usd
              </Typography>
            </li>

            <li className="flex items-center justify-start mt-4 gap-2 ">

              <Typography className="text-indigo-900">
                {languaje.value === 'En' ? 'Current payed:' : 'Pago actual:'}
              </Typography>

              <Typography variant="h5" className="text-indigo-900">
                {selectedSale.payed && selectedSale.payed.toFixed(2)}
              </Typography>

              <Typography className="text-indigo-900">
                Usd
              </Typography>
            </li>

            <li className="flex items-center justify-start mt-4 gap-2 ">

              <Typography className="text-indigo-900">
                {languaje.value === 'En' ? 'Total after this pay:' : 'Pago despues de este abono:'}
              </Typography>

              <Typography variant="h5" className="text-indigo-900">
                {selectedSale.total && (selectedSale.payed + parseFloat(pay.payAmmount)).toFixed(2)}
              </Typography>

              <Typography className="text-indigo-900">
                Usd
              </Typography>
            </li>

            <li className="flex items-baseline justify-start gap-2 ">
              <Typography className="text-indigo-900 font-semibold">
                {languaje.value === 'En' ? 'Payment:' : 'Abono:'}
              </Typography>
              {/* contenedor inputs izquierdos */}
              <div className="w-40 overflow-hidden">

                {/* input de etiqueta */}
                <Input label={languaje.value === 'En' ? '' : ''} name="cash"
                  value={pay.payAmmount && pay.payAmmount} size="md" variant='standard'
                  onChange={e => setPay(handlerReplace(pay, 'payAmmount', e.target.value))} color="indigo"
                />
              </div>
              <Typography className="text-indigo-900">
                Usd
              </Typography>
            </li>
            {/* <li className="flex items-baseline justify-start gap-2 ">
              <Typography className="text-indigo-900 font-semibold">
                  {languaje.value === 'En' ? 'Card:' : 'Tarjeta:'}
              </Typography> */}
            {/* contenedor inputs izquierdos */}
            {/* <div className="w-40 overflow-hidden"> */}

            {/* input de etiqueta */}
            {/* <Input label={languaje.value === 'En' ? '' : ''}  name="card"              
                  value={pay.paymentMethods && pay.paymentMethods[1].ammount} size="md" variant='standard'
                  onChange={e=>handlerPayMethod(e,1)} color="indigo"
                  />
              </div>
              <Typography className="text-indigo-900">
                  Usd
              </Typography>
              </li>
              <li className="flex items-baseline justify-start gap-2 ">
              <Typography className="text-indigo-900 font-semibold">
                  {languaje.value === 'En' ? 'Transfer:' : 'Transferencia:'}
              </Typography> */}
            {/* contenedor inputs izquierdos */}
            {/* <div className="w-40 overflow-hidden"> */}

            {/* input de etiqueta */}
            {/* <Input label={languaje.value === 'En' ? '' : ''}  name="transfer"              
                  value={pay.paymentMethods && pay.paymentMethods[2].ammount} size="md" variant='standard'
                  onChange={e=>handlerPayMethod(e,2)} color="indigo"
                  />
              </div>
              <Typography className="text-indigo-900">
                  Usd
              </Typography>
              </li> */}

          </ul>
        </article>

      </CardBody>

      <CardFooter className="grid  w-full gap-4 md:grid-cols-2">

        <div className="h-12 w-full">
          {alert}
        </div>

        <div className="h-12 w-full flex justify-end">

          {
            !loading

              ?

              <Button className=" bg-indigo-900 text-indigo-50 
            hover:bg-pink-900 hover:text-pink-50
            transition-all duration-300" disabled={enviado || !selectedSale.debt || !selectedSale || !pay.payAmmount}
                onClick={send}
              >
                {languaje.value === "En" ? "Pay" : "Abonar"}
              </Button>

              :


              <Spinner color="indigo" className="" />
          }

        </div>


      </CardFooter>


    </Card>
  )
}

export default FormPagos
