import { useEffect, useState } from 'react';
import { FaTimes } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getAllArtisans } from '../../redux/actions/artisans/artisansActions';
import { createLote } from '../../redux/actions/lotes/lotesActions';
import { GetNameListProducts } from '../../redux/actions/products/productsActions';

import AddButton from '../AddButton';

import { handlerEnter, handlerReplace, testFloat, testNumber } from '@/helpers/helpersForm';

// Importaciones de material-taildwind
import {
  Button,
  Card,
  CardFooter,
  Input,
  Spinner,
  Typography
} from "@material-tailwind/react";

import { loteformValidateInitialState } from '@/data/formInitialStates';
import 'react-day-picker/dist/style.css';
import ReactSelectList from '../Helpers/ReactSelectList';

export default function FormLote() {

  const dispatch = useDispatch();
  const { login, languaje, allArtisans: artesanos } = useSelector(state => state);
  const { nameList } = useSelector(state => state.productControl);
  const date = new Date();

  const [componentReady, setComponentReady] = useState(false);
  const [renderProductos, setRenderProductos] = useState([]);
  const [renderArtesanos, setRenderArtesanos] = useState([]);
  const [validated, setValidated] = useState(loteformValidateInitialState)

  useEffect(() => {
    setComponentReady(true);
    return () => setComponentReady(false);
  }, [])

  useEffect(() => {
    if (!componentReady) return;
    dispatch(getAllArtisans());
    dispatch(GetNameListProducts());
  }, [componentReady]);

  useEffect(() => {
    const cookProducts = nameList.map(({ name, id }) => ({ name: `#${id} ${name}`, id }))
    setRenderProductos(cookProducts);
  }, [nameList])

  useEffect(() => {
    const cookArtisans = artesanos.map(({ firstName, lastName, id }) => ({ name: `${firstName} ${lastName}`, id: id }))
    setRenderArtesanos(cookArtisans);
  }, [artesanos])

  const [validatedMicrolots, setValidatedMicrolots] = useState([
    {
      "productId": false,
      "artisanId": false,
      "ammountBox": false,
      "pricePerProduct": false
    }
  ])

  const [ready, setReady] = useState(false)

  const [lote, setLote] = useState({
    "dateLote": date,
    "userId": login.id,
    "totalAmmount": "",
    "dateViatico": "",
    "mealViatico": "",
    "fuelViatico": "",
    "hotelViatico": "",
    "casetasViatico": "",
    "otherViatico": "",
    "totalViatico": 0,
    "totalCost": 0,
    "microLot": [
      {
        "productId": "",
        "artisanId": "",
        "typeBox": "adquisicion",
        "dateBox": date,
        "ammountBox": "",
        "ammountProduct": "",
        "ammountProducBox": "",
        "adquisitionCost": "",
        "pricePerProduct": ""
      }
    ]
  })


  const [alerta, setAlerta] = useState(<div></div>);

  const status = useSelector(state => state.status);
  const [enviado, setEnviado] = useState(false);

  const loading = useSelector(state => state.loading)

  const navigate = useNavigate();

  const totalViaticos = () => {

    let sumaViatico = []
    let rSuma = 0;

    if (lote.mealViatico) sumaViatico.push(parseFloat(lote.mealViatico))
    if (lote.fuelViatico) sumaViatico.push(parseFloat(lote.fuelViatico))
    if (lote.hotelViatico) sumaViatico.push(parseFloat(lote.hotelViatico))
    if (lote.casetasViatico) sumaViatico.push(parseFloat(lote.casetasViatico))
    if (lote.otherViatico) sumaViatico.push(parseFloat(lote.otherViatico))

    if (sumaViatico.length !== 0) {
      sumaViatico.forEach(element => {
        rSuma += element
      })
    }

    if (rSuma !== lote.totalViatico) {
      let newConfig = {
        ...lote,
        ['totalViatico']: rSuma,
      };

      setLote(newConfig);
    }

  }

  const totalesMicroLote = () => {

    let array = lote.microLot;
    let total = 0;
    let costo = 0;

    array.forEach((element) => {

      if (element.ammountBox) {
        if (element.ammountProduct) {
          element.ammountProducBox = element.ammountBox === "0"
            ? parseInt(element.ammountProduct)
            : parseInt(element.ammountProduct) * parseInt(element.ammountBox);

          total += parseInt(element.ammountProducBox);
        }
      } else if (element.ammountProduct) {
        element.ammountProducBox = parseInt(element.ammountProduct);
        total += parseInt(element.ammountProduct);
      }

      if (element.pricePerProduct) {

        const sum = parseFloat(element.pricePerProduct) * parseFloat(element.ammountProducBox)
        element.adquisitionCost = parseFloat(sum.toFixed(2));
      } else {
        element.adquisitionCost = 0
      }

      if (element.adquisitionCost) costo += element.adquisitionCost
    })

    let newConfig = {
      ...lote,
      microLot: array,
      totalAmmount: total,
      totalCost: costo
    };

    setLote(newConfig);

  }



  useEffect(() => {
    console.log(lote)
    totalViaticos()

    let newConfig = { ...validated }

    if (lote.mealViatico !== "")
      newConfig.mealViatico = testFloat(lote.mealViatico)
    else newConfig.mealViatico = true

    if (lote.otherViatico !== "")
      newConfig.otherViatico = testFloat(lote.otherViatico)
    else newConfig.otherViatico = true

    if (lote.fuelViatico !== "")
      newConfig.fuelViatico = testFloat(lote.fuelViatico)
    else newConfig.fuelViatico = true

    if (lote.casetasViatico !== "")
      newConfig.casetasViatico = testFloat(lote.casetasViatico)
    else newConfig.casetasViatico = true

    if (lote.hotelViatico !== "")
      newConfig.hotelViatico = testFloat(lote.hotelViatico)
    else newConfig.hotelViatico = true

    lote.microLot.forEach(({ productId, artisanId, ammountBox, ammountProduct, pricePerProduct }, key) => {

      let newArray = validatedMicrolots;

      if (productId !== "") newArray[key].productId = testNumber(productId);
      else newArray[key].productId = false

      if (artisanId !== "") newArray[key].artisanId = testNumber(artisanId);
      else newArray[key].artisanId = false

      if (ammountBox !== "") newArray[key].ammountBox = testNumber(ammountBox);
      else newArray[key].ammountBox = false

      if (ammountProduct !== "") newArray[key].ammountProduct = testNumber(ammountProduct);
      else newArray[key].ammountProduct = false

      if (pricePerProduct !== "") newArray[key].pricePerProduct = testFloat(pricePerProduct);
      else newArray[key].pricePerProduct = false


      setValidatedMicrolots(newArray);

    })

    setValidated(newConfig);

  }, [lote])

  useEffect(() => {

    const viaticosReady = !Object.values(validated).includes(false);

    let productsReady = false
    let countProducts = 0;

    validatedMicrolots.forEach(el => {
      if (Object.values(el).includes(false)) countProducts++
    })

    productsReady = countProducts === 0 ? true : false;

    if (viaticosReady && productsReady) setReady(true);
    else setReady(false)

  }, [validated, validatedMicrolots])

  let handlerInputNumber = e => {
    let formConstruct = {
      ...lote,
      [e.target.name]: parseFloat(e.target.value)
    }

    setLote(formConstruct)

  }

  let handleInputArray = (e, key) => {

    const nuevoArray = lote.microLot
    nuevoArray[key] = {
      ...nuevoArray[key],
      [e.target.name]: e.target.value
    }


    let newConfig = {
      ...lote,
      microLot: nuevoArray,
    };

    setLote(newConfig);
    totalesMicroLote()
  };

  function agregarMicroLot() {
    // Creamos una copia del array original y agregamos un nuevo elemento
    let nuevoArray = [...lote.microLot, {
      "productId": "",
      "artisanId": "",
      "typeBox": "adquisicion",
      "dateBox": date,
      "ammountBox": "",
      "ammountProduct": "",
      "ammountProducBox": "",
      "adquisitionCost": "",
      "pricePerProduct": ""
    }];

    // Creamos una nueva copia del objeto de estado y actualizamos el array dentro de él
    const nuevoObjeto = { ...lote, microLot: nuevoArray };

    // Actualizamos el estado con el nuevo objeto que contiene el nuevo array
    setLote(nuevoObjeto);

    // Creamos una copia del array original y agregamos un nuevo elemento
    nuevoArray = [...validatedMicrolots, {
      "productId": false,
      "artisanId": false,
      "ammountBox": false,
      "ammountProduct": false,
      "pricePerProduct": false
    }
    ];

    // Actualizamos el estado con el nuevo objeto que contiene el nuevo array
    setValidatedMicrolots(nuevoArray);
  }

  function eliminarMicroLot(key) {

    // Creamos una nueva copia del array que excluya el elemento con la key dada
    let nuevoArray = lote.microLot;

    nuevoArray.splice(key, 1);

    // Creamos una nueva copia del objeto de estado y actualizamos el array dentro de él
    const nuevoObjeto = { ...lote, microLot: nuevoArray };

    // Actualizamos el estado con el nuevo objeto que contiene el nuevo array
    setLote(nuevoObjeto);

    // Creamos una nueva copia del array que excluya el elemento con la key dada
    nuevoArray = validatedMicrolots;

    //Borramos elúltimo elemento
    nuevoArray.splice(key, 1);

    // Actualizamos el estado con el nuevo objeto que contiene el nuevo array
    setValidatedMicrolots(nuevoArray);
  }
  const validacion = e => {
    e.preventDefault();
    setAlerta(<div></div>);
    dispatch(createLote(lote));
    setEnviado(true);

  };

  useEffect(() => {
    setTimeout(() => {
      if (enviado && status >= 200 && status <= 299) {
        setLote({
          "dateLote": date,
          "userId": login.id,
          "totalAmmount": "",
          "dateViatico": "",
          "mealViatico": "",
          "fuelViatico": "",
          "hotelViatico": "",
          "casetasViatico": "",
          "otherViatico": "",
          "totalViatico": 0,
          "totalCost": 0,
          "microLot": [
            {
              "productId": "",
              "artisanId": "",
              "typeBox": "adquisicion",
              "dateBox": date,
              "ammountBox": "",
              "ammountProduct": "",
              "ammountProducBox": "",
              "adquisitionCost": "",
              "pricePerProduct": ""
            }
          ]
        })

        setAlerta(
          <Typography variant="paragraph" color="green">
            El lote ha sido creado exitosamente.
          </Typography>
        );
        setTimeout(() => {
          navigate('/admin/lotes')
        }, 10);
      } else if (enviado && status) {
        setAlerta(
          <Typography variant="paragraph" color="red">
            Ha ocurrido un error al crear el lote.
          </Typography>
        );
      }
    }, 100);

  }, [enviado, status]);

  const currentDate = new Date(); // Obtiene la fecha actual
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth() + 1; // Sumamos 1 ya que los meses en JavaScript son zero-based

  const [selectedDate, setSelectedDate] = useState('');

  const handleDateChange = (event) => {

    const selected = new Date(event.target.value);
    const selectedYear = selected.getUTCFullYear();
    const selectedMonth = selected.getUTCMonth() + 1;


    // Verifica si el año y el mes seleccionados coinciden con el año y el mes actual
    if (selectedYear === currentYear && selectedMonth === currentMonth) {
      setSelectedDate(event.target.value);

      let newConfig = handlerReplace(validated, "dateViatico", true);
      setValidated(newConfig);

      newConfig = handlerReplace(lote, "dateViatico", selected);
      setLote(newConfig);

    } else {
      // Si no coincide, puedes mostrar un mensaje de error o tomar alguna otra acción
      // alert('Selecciona una fecha válida para el mes actual.');
    }
  };


  const minDate = `${currentYear}-${currentMonth.toString().padStart(2, '0')}-01`; // Fecha mínima del mes actual
  const maxDate = `${currentYear}-${currentMonth.toString().padStart(2, '0')}-31`; // Fecha máxima del mes actual

  return (
    <div className="w-full">
      <div className="flex flex-col justify-left items-center w-full">
        <Card className="gray-50 px-5 py-5 w-full lg:w-9/12 m-10 " shadow>
          <Typography variant="h4" className="text-pink-700">
            Art•Mex Imports•Corp
          </Typography>

          <Typography color="gray" className="mt-1 text-indigo-900 font-bold text-lg">
            {languaje.value === "En" ? "New Lot" : "Nuevo Lote"}
          </Typography>

          <div className="my-2 border-y-gray-300 border-y py-3">

            <form className=" mb-2 w-full ">

              <div className="mb-4 w-full flex flex-col gap-6">

                <fieldset>
                  <legend className="text-indigo-900 w-full mb-4">
                    {languaje.value === "En" ? "Per Diem" : "Viáticos"}
                  </legend>

                  <div className="flex flex-col items-center md:flex-row justify-center gap-2 lg:justify-start lg:items-baseline lg:gap-10">

                    <div className="flex w-full lg:w-2/5 mb-5 justify-betwen flex-col items-center gap-4">
                      <div className="w-full flex flex-col">

                        <Input type="date" size="lg" label={languaje.value === "En" ? "PerDiem Date" : "Fecha viáticos"}
                          name="dateViatico" min={minDate} max={maxDate}
                          success={validated.dateViatico}
                          error={!validated.dateViatico}
                          value={selectedDate} onChange={handleDateChange}
                        />
                        {
                          !validated.dateViatico
                            ? (
                              <div className="flex items-center text-sm text-red-700">
                                <Typography variant="small">
                                  La fecha es obligatoria y debe pertenecer al mes actual
                                </Typography>

                              </div>
                            ) :
                            ('')
                        }
                      </div>

                      <div className="w-full flex items-baseline gap-2">
                        $
                        <Input type="number" size="lg" label={languaje.value === "En" ? "Food MXN" : "Alimentos MXN"}
                          name="mealViatico" success={lote.mealViatico === "" ? false : validated.mealViatico}
                          value={lote.mealViatico} onChange={e => handlerInputNumber(e)}
                        />
                      </div>

                      <div className="w-full flex items-baseline gap-2 ">
                        $
                        <Input type="number" size="lg" label={languaje.value === "En" ? "Others MXN" : "Otros MXN"}
                          name="otherViatico" success={lote.otherViatico === "" ? false : validated.otherViatico}
                          value={lote.otherViatico} onChange={e => handlerInputNumber(e)}
                        />
                      </div>


                    </div>

                    <div className="flex w-full lg:w-2/5 mb-5 justify-betwen flex-col items-center gap-4">

                      <div className="w-full flex items-baseline gap-2">
                        $
                        <Input type="number" size="lg" label={languaje.value === "En" ? "Fuel MXN" : "Combustible MXN"}
                          name="fuelViatico" success={lote.fuelViatico === "" ? false : validated.fuelViatico}
                          value={lote.fuelViatico} onChange={e => handlerInputNumber(e)}
                        />
                      </div>
                      <div className="w-full flex items-baseline gap-2">
                        $
                        <Input type="number" size="lg" label={languaje.value === "En" ? "Tollbooths Date" : "Casetas  MXN"}
                          name="casetasViatico" success={lote.casetasViatico === "" ? false : validated.casetasViatico}
                          value={lote.casetasViatico} onChange={e => handlerInputNumber(e)}
                        />
                      </div>
                      <div className="w-full flex items-baseline gap-2">
                        $
                        <Input type="number" size="lg" label={languaje.value === "En" ? "Hotel MXN" : "Hotel MXN"}
                          name="hotelViatico" success={lote.hotelViatico === "" ? false : validated.hotelViatico}
                          value={lote.hotelViatico} onChange={e => handlerInputNumber(e)}
                        />
                      </div>

                    </div>

                  </div>
                </fieldset>

                <fieldset>

                  <legend className="text-indigo-900 w-full mb-4">
                    {languaje.value === "En" ? "Products" : "Productos"}
                  </legend>

                  <div className="flex w-full justify-left flex-col items-stretch gap-4">

                    {lote.microLot.map(
                      ({ ammountBox, ammountProduct, ammountProducBox, adquisitionCost, pricePerProduct }, key) => {
                        return (
                          <div key={key}>
                            <div className={`w-3/4 flex ${key !== (lote.microLot.length - 1) || key === 0 ? "justify-start" : "justify-end"} `}>

                            </div>
                            <div className="flex flex-col md:flex-row w-full justify-left items-center gap-4 flex-wrap">

                              <img src={nameList.find(product => product.id === lote.microLot[key].productId)?.imageProduct} className="w-24 h-24 object-cover" />
                              <div className='w-full md:w-1/3'>
                                <div className='w-full flex items-center gap-4'>

                                  <ReactSelectList
                                    options={renderProductos}
                                    placeholder={{
                                      en: 'Products',
                                      es: 'Productos'
                                    }}
                                    form={lote}
                                    setForm={setLote}
                                    target='productId'
                                    index={key}
                                    listName='microLot'
                                    toReplace='@'
                                    error={!validatedMicrolots[key].productId}
                                    success={validatedMicrolots[key].productId}
                                  />

                                  {key !== (lote.microLot.length - 1) || key === 0
                                    ? "" :
                                    <FaTimes className='text-gray-400
                                  hover:cursor-pointer hover:text-pink-700 hover:rotate-180
                                  transition-all duration-300'
                                      title="Eliminar entrada"
                                      onClick={() => eliminarMicroLot(key)}
                                    />}
                                </div>
                                {
                                  !validatedMicrolots[key].productId
                                    ? (
                                      <div className="flex items-center text-sm text-red-700">
                                        <Typography variant="small">
                                          {languaje.value === "En" ? `The Product ${key + 1} is mandatory!` : `El producto ${key + 1} es obligatorio!`}
                                        </Typography>

                                      </div>
                                    ) :
                                    ('')
                                }

                              </div>

                              <div className='w-full md:w-1/3'>



                                <ReactSelectList
                                  options={renderArtesanos}
                                  placeholder={{
                                    en: 'Artisans',
                                    es: 'Artesanos'
                                  }}
                                  form={lote}
                                  setForm={setLote}
                                  target='artisanId'
                                  index={key}
                                  listName='microLot'
                                  error={!validatedMicrolots[key].artisanId}
                                  success={validatedMicrolots[key].artisanId}
                                />

                                {
                                  !validatedMicrolots[key].artisanId
                                    ? (
                                      <div className="flex items-center text-sm text-red-700">
                                        <Typography variant="small">
                                          {languaje.value === "En" ? `The  Product´s ${key + 1} Artisan is mandatory!` : `El artesano del Producto ${key + 1} es obligatorio!`}
                                        </Typography>

                                      </div>
                                    ) :
                                    ('')
                                }
                              </div>

                              <div className='w-full md:w-1/3'>
                                <Input size="lg" label={languaje.value === "En" ? "Boxes ammount" : "Número de cajas"}
                                  name={`ammountBox`} success={validatedMicrolots[key].ammountBox}
                                  error={!validatedMicrolots[key].ammountBox}
                                  value={ammountBox} onChange={e => handleInputArray(e, key)}
                                />
                                {
                                  !validatedMicrolots[key].ammountBox
                                    ? (
                                      <div className="flex items-center text-sm text-red-700">
                                        <Typography variant="small">
                                          {languaje.value === "En" ? `The  boxes ammount is mandatory and has to be an integer!` : `El Número de cajas es obligatorio y debe ser un número entero!`}
                                        </Typography>

                                      </div>
                                    ) :
                                    ('')
                                }
                              </div>

                              <div className='w-full md:w-1/3'>
                                <Input size="lg" label={languaje.value === "En" ? "Products per box" : "Productos por Caja"} type="number"
                                  success={validatedMicrolots[key].ammountProduct}
                                  name="ammountProduct" error={!validatedMicrolots[key].ammountProduct}
                                  value={ammountProduct} onChange={e => handleInputArray(e, key)}
                                />
                                {
                                  !validatedMicrolots[key].ammountProduct
                                    ? (
                                      <div className="flex items-center text-sm text-red-700">
                                        <Typography variant="small">
                                          {
                                            languaje.value === "En"

                                              ?

                                              `The  boxes ammount is mandatory and has to be an integer!`

                                              :

                                              `La cantidad de productos por caja es obligatoria y debe ser un número entero!`
                                          }
                                        </Typography>

                                      </div>
                                    ) :
                                    ('')
                                }
                              </div>

                              <div className='w-full md:w-1/3'>
                                <Input size="lg" label={languaje.value === "En" ? "Cost per piece" : "Costo p/pieza"} type="number"
                                  error={!validatedMicrolots[key].pricePerProduct}
                                  success={validatedMicrolots[key].pricePerProduct}
                                  name="pricePerProduct" onKeyDown={e => handlerEnter(e, agregarMicroLot)}
                                  value={pricePerProduct} onChange={e => handleInputArray(e, key)}
                                />                                  {
                                  !validatedMicrolots[key].pricePerProduct
                                    ? (
                                      <div className="flex items-center text-sm text-red-700">
                                        <Typography variant="small">
                                          {
                                            languaje.value === "En"

                                              ?

                                              `The cost per piece is mandatory and has to be an integer!`

                                              :

                                              `El costo por pieza es obligatorio y debe ser un número decimal!`
                                          }

                                        </Typography>

                                      </div>
                                    ) :
                                    ('')
                                }
                              </div>

                              <div className='w-full md:w-1/3'>
                                <Typography className="mt-1 text-indigo-900 text-lg text-right w-full">
                                  {languaje.value === "En" ? "Microlot´s Pieces" : "Piezas Microlote"} <span className="text-pink-700">{ammountProducBox}</span>
                                </Typography>
                                <Typography className="mt-1 text-indigo-900 text-lg text-right w-full">
                                  {languaje.value === "En" ? "Microlot's Cost" : "Costo Microlote"} $<span className="text-pink-700">{adquisitionCost}</span> MXN
                                </Typography>
                              </div>

                            </div>

                          </div>


                        )
                      })}


                  </div>

                  <AddButton add={agregarMicroLot} />

                </fieldset>

              </div>

            </form>
          </div>
          <Card className="gray-50 px-5 py-5 lg:fixed lg:right-10 lg:top-40 lg:z-10" shadow={true}>
            <Typography variant="h5" className="text-pink-700">
              {languaje.value === "En" ? "Lot Resume" : "Resumen de Lote"}
            </Typography>

            <div className="border-b border-b-gray-300">
              <Typography variant="h6" className="text-indigo-900">
                {languaje.value === "En" ? "Total Pieces" : "Piezas Totales"}
              </Typography>
              <Typography variant="h6" className="text-indigo-700">
                {lote.totalAmmount}
              </Typography>
            </div>

            <div className="border-b border-b-gray-300">
              <Typography variant="h6" className="text-indigo-900">
                {languaje.value === "En" ? "Total Per Diem" : "Viáticos Totales"}
              </Typography>
              <Typography variant="h6" className="text-indigo-700">
                $ {lote.totalViatico} MXN
              </Typography>
            </div>

            <div className="border-b border-b-gray-300">
              <Typography variant="h6" className="text-indigo-900">
                {languaje.value === "En" ? "Total Lot's Cost" : "Costo Total Lote"}
              </Typography>
              <Typography variant="h6" className="text-indigo-700">
                $ {lote.totalCost} MXN
              </Typography>
            </div>

          </Card>

          <CardFooter className="grid  w-full gap-4 md:grid-cols-2">

            <div className="h-12 w-full">
              {alerta}
            </div>


            <div className="h-12 w-full flex justify-end">
              {
                !loading

                  ?

                  <Button className=" bg-indigo-900 text-indigo-50 
                  hover:bg-pink-900 hover:text-pink-50
                  transition-all duration-300" disabled={!ready || enviado}
                    onClick={e => validacion(e)}
                  >
                    {languaje.value === "En" ? "Create Lot" : "Crear Lote"}
                  </Button>

                  :


                  <Spinner color="indigo" className="" />
              }

            </div>


          </CardFooter>

        </Card>


      </div>
    </div>
  );
}