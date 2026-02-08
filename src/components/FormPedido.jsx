//IMportamos Hooks
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

//Importamoas acciones de redux
import { getAllClients } from '@/redux/actions/clients/clientsActions';
import { createPedido } from '@/redux/actions/pedidos/pedidosActions';
import Select from "react-select";
import { getAllProducts } from '../redux/actions/products/productsActions';

//Importamos los helpers
import {
  handlerEnter,
  handlerInputText,
  handlerReplace,
  testNumber,
  testObservation
} from "../helpers/helpersForm";

//Impoertamos componentes
import DialogConfirm from '../components/DialogConfirmProducts';
import Loader from '../components/Loader';

//Importamos iconos de react-icons/fa
import {
  FaTimes,
} from 'react-icons/fa';

// Importaciones de material-taildwind
import {
  Button,
  Card,
  CardFooter,
  Input,
  Spinner,
  Typography
} from "@material-tailwind/react";
import AddButton from './AddButton';

export default function FormPedido() {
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

  //Se declara el dispatch
  const dispatch = useDispatch();

  //Se declara la navegación
  const navigate = useNavigate();

  //Se asignan los estados de redux
  const login = useSelector(state => state.login);
  const productos = useSelector(state => state.allProducts);
  const status = useSelector(state => state.status);
  const loading = useSelector(state => state.loading);
  const clients = useSelector(state => state.allClients);
  const languaje = useSelector(state => state.languaje);
  const selectStyle = useSelector(state => state.selectStyle);

  const [clientsOptions, setClientsOptions] = useState([]);
  const [selectedClient, setSelectedClient] = useState("");


  const [productsOptions, setProductsOptions] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState([""]);


  useEffect(() => {

    let newArray = [];

    productos.map(({ id, name }, key) =>
      newArray.push({ label: `#${id} ${name.replaceAll("@", " ")}`, value: id })
    )

    setProductsOptions(newArray);


  }, [productos])

  useEffect(() => {

    let newArray = [];

    clients.map(({ id, tiendaNombre }, key) =>
      newArray.push({ label: `#${id} ${tiendaNombre}`, value: id })
    )

    setClientsOptions(newArray);


  }, [clients])

  //Se llaman a las action creatal rederizar el componente
  useEffect(() => {
    dispatch(getAllProducts());
    dispatch(getAllClients())
  }, []);

  //Se declara una nueva fecha
  const date = new Date();

  //Se declara el state de la caja
  const [pedido, setPedido] = useState({
    "userId": login.id,
    "date": date,
    "observation": "",
    "totalAmmount": 0,
    "microOrders": [{
      "productId": "",
      "ammountRequired": ""
    }],
    "clientId": ""
  })

  const [validated, setValidated] = useState({
    "clientId": false,
    "observation": false
  })

  const [microOrdersValidate, setMicroOrdersValodate] = useState([
    {
      "productId": false,
      "ammountRequired": false
    }
  ])

  const [ready, setReady] = useState(false);

  useEffect(() => {


    console.log(selectedClient.value);

    let newConfig = { ...validated };

    if (selectedClient.value)
      newConfig.clientId = testNumber(selectedClient.value);

    else
      newConfig.clientId = false;


    setValidated(newConfig);

    newConfig = handlerReplace(pedido, "clientId", selectedClient.value);

    setPedido(newConfig);

  }, [selectedClient])

  useEffect(() => {

    let newConfig = [...microOrdersValidate];

    selectedProduct.map(({ value }, key) => {
      newConfig[key].productId = testNumber(value);
    })

    setMicroOrdersValodate(newConfig)

    newConfig = [...pedido.microOrders]

    selectedProduct.map(({ value }, key) => {

      newConfig[key] = {
        ...newConfig[key],
        "productId": value
      }
      // newConfig[key].productId = value;

    })

    const newOrder = {
      ...pedido,
      microOrders: newConfig
    }

    console.log(newOrder);

    setPedido(newOrder);

  }, [selectedProduct])



  //Manejador total caja
  const totalPedido = () => {

    let rSuma = 0;

    pedido.microOrders.forEach(element => {
      if (element.ammountRequired) rSuma += element.ammountRequired
    })

    if (pedido.totalAmmount !== rSuma)
      setPedido(handlerReplace(pedido, "totalAmmount", rSuma))

  }

  //Se definen los state
  const [alerta, setAlerta] = useState(<div></div>);
  const [enviado, setEnviado] = useState(false);
  const [loader, setLoader] = useState(null);

  // Actualizamos el loader
  useEffect(() => {
    loading ? setLoader(<Loader />) : setLoader(null);
  }, [loading]);

  let handleOptionArray = (e, key) => {

    const nuevoArray = [...selectedProduct];
    nuevoArray[key] = e

    setSelectedProduct(nuevoArray);

    // const nuevoArray = pedido.microOrders
    // nuevoArray[key] = {
    //   ...nuevoArray[key],
    //   [propiedad]:e
    // }


    // let newConfig = {
    //   ...pedido,
    //   microOrders: nuevoArray,
    // };

    // setPedido(newConfig);

  };

  let handleInputArray = (e, key) => {

    const nuevoArray = pedido.microOrders
    nuevoArray[key] = {
      ...nuevoArray[key],
      [e.target.name]: isNaN(parseInt(e.target.value)) ? "" : parseInt(e.target.value)
    }


    let newConfig = {
      ...pedido,
      microOrders: nuevoArray,
    };

    setPedido(newConfig);
  };

  const handlerKey = (e, key) => {

    handlerEnter(e, agregarProducto);

  }

  const agregarProducto = () => {



    // Creamos una copia del array original y agregamos un nuevo elemento
    let nuevoArray = [...pedido.microOrders, {
      "productId": "",
      "ammountRequired": ""
    }];

    // Creamos una nueva copia del objeto de estado y actualizamos el array dentro de él
    const nuevoObjeto = {
      ...pedido,
      microOrders: nuevoArray
    };

    // Actualizamos el estado con el nuevo objeto que contiene el nuevo array
    setPedido(nuevoObjeto);

    nuevoArray = [...microOrdersValidate, {
      "productId": false,
      "ammountRequired": false
    }];

    setMicroOrdersValodate(nuevoArray);

    nuevoArray = [...selectedProduct, ""];

    setSelectedProduct(nuevoArray);

  }

  function eliminarProducto(key) {

    // Creamos una nueva copia del array que excluya el elemento con la key dada
    let nuevoArray = pedido.microOrders;

    nuevoArray.splice(key, 1)

    // Creamos una nueva copia del objeto de estado y actualizamos el array dentro de él
    const nuevoObjeto = {
      ...pedido,
      microOrders: nuevoArray
    };


    // Actualizamos el estado con el nuevo objeto que contiene el nuevo array
    setPedido(nuevoObjeto);

    nuevoArray = [...microOrdersValidate];

    nuevoArray.splice(key, 1);

    setMicroOrdersValodate(nuevoArray);

    nuevoArray = [...selectedProduct];

    nuevoArray.splice(key, 1);

    setSelectedProduct(nuevoArray);
  }

  const validacion = e => {
    e.preventDefault();

    const msgs = []

    if (pedido.clientId === "")
      msgs.push("No ha seleccionado al cliente")

    if (pedido.microOrders) {
      pedido.microOrders.forEach(({ productId, ammountRequired }, key) => {

        if (productId === "")
          msgs.push(`No se ha seleccionado el producto ${key + 1}`)

        if (ammountRequired === "")
          msgs.push(`No ha ingresado una cantidad para el producto ${key + 1}`)
      })
    }

    handlerOpenConfirm();


  };


  useEffect(() => {
    setTimeout(() => {
      if (enviado && status >= 200 && status <= 299) {
        setPedido({
          "userId": login.id,
          "date": date,
          "observation": "",
          "totalAmmount": 0,
          "microOrders": [{
            "productId": "",
            "ammountRequired": ""
          }],
          "clientId": ""
        })

        setAlerta(
          <Typography variant="paragraph" color="green">
            {
              languaje.value === "En"

                ?

                "Order created succesfully"

                :

                "El pedido se ha creado correctamente"
            }

          </Typography>
        );
        setTimeout(() => {
          navigate('/admin/pedidos')
        }, 1000);
      } else if (enviado && status) {
        setAlerta(
          <Typography variant="paragraph" color="red">
            {
              languaje.value === "En"

                ?

                "Something went wrong"

                :

                "Ha ocurrido un error al crear el pedido"
            }
          </Typography>
        );

        if (enviado) setEnviado(false)
      }
    }, 100);

  }, [enviado, status]);

  //Estado para abrir dialogo de confirmación
  const [openConfirm, setOpenConfirm] = useState(false);

  //Manejador dialogo confirmación
  const handlerOpenConfirm = () => setOpenConfirm(!openConfirm);

  const handlerSend = () => {
    dispatch(createPedido(pedido));
    setEnviado(true);
    handlerOpenConfirm();
  }

  const [productsTable, setProductsTable] = useState([]);


  useEffect(() => {

    document.getElementById(pedido.microOrders.length).focus();

    let arr = []
    pedido.microOrders.forEach(({ productId, ammountRequired }) => {

      const product = productos.find((product) => product.id === productId);

      arr.push({
        name: product ? product.name.replaceAll("@", " ") : "",
        ammount: ammountRequired
      })
    })

    setProductsTable(arr);

    totalPedido();

    let newConfig = { ...validated };

    if (pedido.observation)
      newConfig.observation = testObservation(pedido.observation);
    else newConfig.observation = true

    setValidated(newConfig);

    newConfig = [...microOrdersValidate];

    pedido.microOrders.map(({ ammountRequired }, key) => {

      if (ammountRequired)
        newConfig[key].ammountRequired = testNumber(ammountRequired);
      else
        newConfig[key].ammountRequired = false;
    })

    setMicroOrdersValodate(newConfig);

  }, [pedido])


  useEffect(() => {

    const allValidated = Object.values(validated).every(value => value === true);

    let microOrderValiodated = true;
    microOrdersValidate.map((el, key) => {
      if (!Object.values(el).every(value => value === true))
        microOrderValiodated = false;
    })

    setReady(allValidated && microOrderValiodated);

  }, [validated, microOrdersValidate])

  const contenedorStyle = "flex flex-col items-center md:flex-row justify-center sm:items-start gap-2 md:justify-start md:items-start  md:gap-10"
  const inputContenedorStyle = "flex w-full sm:w-2/3 md:w-1/3 lg:w-1/4 mb-5 justify-betwen flex-col items-center gap-4";

  return (
    <div className="w-full">

      <DialogConfirm boxes={productsTable}
        open={openConfirm} handlerOpen={handlerOpenConfirm}
        handlerCreate={handlerSend} name="Pedido"
      />

      <div className="flex justify-left items-center w-full" >

        <Card className={`gray-50 px-5 py-5 w-full mt-10 ${style}`} shadow={true}>
          <Typography variant="h4" className="text-pink-700">
            Art•Mex Imports Corp
          </Typography>

          <Typography color="gray" className="mt-1 text-indigo-900 font-bold text-lg">
            {languaje.value === "En" ? "New Order" : "Nuevo Pedido"}
          </Typography>

          <div className="my-2 border-y-gray-300 border-y py-3">

            <form
              className=" mb-2 w-full "

            >

              <div className="mb-4 w-full flex flex-col gap-6">
                <fieldset>
                  <legend className="text-indigo-900 w-full mb-4">
                    {languaje.value === "En" ? "Order" : "Pedido"}
                  </legend>

                  <div
                    className={contenedorStyle}
                  >
                    <div className={inputContenedorStyle}>
                      <Select className={selectStyle} options={clientsOptions} onChange={e => setSelectedClient(e)} value={selectedClient}
                        placeholder={languaje.value === "En" ? "Select Client" : "Selecione Cliente"} styles={{
                          control: (provided) => ({
                            ...provided,
                            borderColor: validated.clientId ? '#009688' : selectedClient !== "" ? 'red' : '',
                          }),
                        }}
                        noOptionsMessage={() => languaje.value === "En" ? "No options available" : "No hay opciones disponibles"}
                      />

                    </div>

                    <div className={inputContenedorStyle}>
                      <Input size="lg" label={languaje.value === "En" ? "Comment" : "Observaciones"} color="indigo"
                        name="observation" success={validated.observation}
                        error={pedido.observation !== "" && !validated.observation}
                        value={pedido.observation} onChange={e => setPedido(handlerInputText(pedido, e))}
                      />
                      {
                        pedido.observation !== "" && !validated.observation
                          ? (
                            <Typography variant="paragraph" color="red" className="text-sm">

                              {
                                languaje.value === "En"

                                  ?

                                  `The comment can have a maximum of 100 characters
                                        include letters and numbers, cannot have spaces at the beginning or end`

                                  :

                                  `La observación puede tener un máximo de 100 caracteres
                                        incluir letras y números, no puede llevar espacios al inicio ni al final`
                              }

                            </Typography>
                          )
                          : ('')
                      }
                    </div>
                  </div>
                </fieldset>

                <fieldset>

                  <legend className="text-indigo-900 w-full mb-4">
                    {languaje.value === "En" ? "Products" : "Productos"}
                  </legend>

                  <div className="flex w-full justify-left flex-col items-stretch gap-4">

                    {pedido.microOrders.map(
                      ({ productId, ammountRequired }, key) => {

                        return (
                          <div key={key}>
                            <div className={contenedorStyle}>
                              <div className={inputContenedorStyle}>

                                <Select className={selectStyle} options={productsOptions}
                                  value={selectedProduct[key]} onChange={(e) => handleOptionArray(e, key)}
                                  placeholder={languaje.value === "En" ? `Select Product ${key + 1}` : `Selecione Producto ${key + 1}`} id={key + 1} styles={{
                                    control: (provided) => ({
                                      ...provided,
                                      borderColor: microOrdersValidate[key].productId ? '#009688' : selectedProduct[key] !== "" ? 'red' : '',
                                    }),
                                  }}
                                  noOptionsMessage={() => languaje.value === "En" ? "No options available" : "No hay opciones disponibles"}
                                />
                              </div>

                              <div className={'w-full flex items-center gap-2 sm:w-2/3 md:w-1/3 lg:w-1/4'}>
                                <Input size="lg" label={languaje.value === "En" ? "Number of Pieces" : "Número de Piezas"} color="indigo"
                                  name="ammountRequired" onKeyDown={e => handlerKey(e, key)}
                                  value={ammountRequired} onChange={e => handleInputArray(e, key)}
                                  success={microOrdersValidate[key].ammountRequired}
                                  error={!microOrdersValidate[key].ammountRequired && ammountRequired !== ""}
                                />
                                {

                                  key !== (pedido.microOrders.length - 1) || key === 0

                                    ?

                                    ""

                                    :

                                    <FaTimes className='text-gray-400
                                      hover:cursor-pointer hover:text-pink-700 hover:rotate-180
                                      transition-all duration-300'
                                      title="Eliminar entrada"
                                      onClick={e => eliminarProducto(key)}
                                    />

                                }
                              </div>

                            </div>

                          </div>
                        )
                      })}
                  </div>


                  <AddButton add={agregarProducto} />

                </fieldset>

              </div>

            </form>
          </div>
          <Card className="gray-50 px-5 py-5 lg:fixed lg:right-5 lg:top-40 lg:z-10" shadow={true}>
            <Typography variant="h5" className="text-pink-700 w-1/2">
              {
                languaje.value === "En"

                  ?

                  "Order Resume"

                  :

                  "Resumen de Orden"
              }
            </Typography>

            <div className="border-b border-b-gray-300">

              {pedido.microOrders.map(({ productId, ammountRequired }, key) => (
                <div key={key}>
                  <Typography className="text-indigo-900 font-semibold">
                    {productId ? productos.find(producto => producto.id === productId).name.replaceAll("@", " ") : ''}
                  </Typography>
                  <Typography className="text-indigo-700">
                    {ammountRequired} {languaje.value === "En" ? "pieces" : "piezas"}
                  </Typography>
                </div>

              ))}
              <Typography variant="h6" className="text-indigo-900">
                {languaje.value === "En" ? "Total Pieces" : "Piezas totales"}
              </Typography>
              <Typography variant="h6" className="text-indigo-700">
                {pedido.totalAmmount}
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
                    onClick={handlerOpenConfirm}
                  >
                    {languaje.value === "En" ? "Create Order" : "Crear Pedido"}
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