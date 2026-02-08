//Importaciones de los hooks
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

//Importaciones de los componentes

//Importaciones de las actioncreates
import { getAllClients } from '@/redux/actions/clients/clientsActions';
import { getAllPrices } from '@/redux/actions/prices/pricesActions';
import { clearTarima, findTarima } from '@/redux/actions/tarimas/tarimasActions';
import { findBoxes } from '../redux/actions/boxes/boxesActions';

import { handlerReplace } from '@/helpers/helpersForm';

// Importaciones de material-taildwind
import {
  Button,
  Card,
  CardFooter,
  Checkbox,
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
  Input,
  Spinner,
  Typography
} from "@material-tailwind/react";

import {
  FaEdit,
  FaTimes
} from 'react-icons/fa';

//Importación del select
import { createSale } from '@/redux/actions/sales/salesActions';
import { actionTypes } from '@/redux/constants/action-types';
import Select from 'react-select';

export default function FormSale() {

  //Se declara el dispatch
  const dispatch = useDispatch();

  //Se asigna la navegación
  const navigate = useNavigate();

  //Se asignan los estados de redux
  const login = useSelector(state => state.login);
  const stores = useSelector(state => state.allStores);
  const acronimos = useSelector(state => state.acronimos);
  const status = useSelector(state => state.status);
  const cajas = useSelector(state => state.filterBoxes);
  const tarima = useSelector(state => state.tarimaById);
  const loading = useSelector(state => state.loading);
  const selectStyle = useSelector(state => state.selectStyle);
  const prices = useSelector(state => state.allPrices);
  const clients = useSelector(state => state.allClients);
  const languaje = useSelector(state => state.languaje)

  const [optionPrices, setOptionPrices] = useState([]);
  const [selectedPrice, setSelectedPrice] = useState("");
  const [optionClients, setOptionClients] = useState([]);
  const [selectedClient, setSelectedClient] = useState("");
  const [ratio, setRatio] = useState(-1);
  const [editingIndex, setEditingIndex] = useState(-1);
  const [editingIndexBox, setEditingIndexBox] = useState(-1);
  const [alerta, setAlerta] = useState(<div></div>);
  const [enviado, setEnviado] = useState(false);
  //Se declaran los states para el Dialog
  const [open, setOpen] = useState(false);
  const [alertMsg, setAlertMsg] = useState('');
  //Se declara el traspaleo a realizar
  const [sale, setSale] = useState({
    "userId": login.id,
    "microBoxSales": [],
    "tarimas": [],
    "totalCost": 0,
    "clientId": "",
    "totalAmmountPay": 0,
    "OrderExist": false,
    "priceboxId": 0,
    "taxAmmount": 0,
    "taxPercentage": 0,
    "ammountWTax": 0,
    "change": 0,
    "paymentMethods": [
      {
        "ammount": 0,
        "paymentMethod": "cash"
      },
      {
        "ammount": 0,
        "paymentMethod": "card"
      },
      {
        "ammount": 0,
        "paymentMethod": "transfer"
      },
    ]
  })
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    return () => setReady(false);
  }, [])
  //Se despachan los almacenes
  useEffect(() => {
    if (!ready) return;
    setSale({ ...sale, date: date })
    dispatch(getAllPrices({}));
    dispatch(clearTarima());
    dispatch(getAllClients({}));
  }, [ready])

  useEffect(() => {
    let options = []
    prices.forEach(({ id, stateName }) => {
      options.push({
        value: id,
        label: stateName
      })
    })
    if (options.length !== optionPrices.length)
      setOptionPrices(options);
  }, [prices]);

  useEffect(() => {
    let options = []
    clients.forEach(({ id, tiendaNombre }) => {
      options.push({
        value: id,
        label: tiendaNombre
      })
    })
    setOptionClients(options);
  }, [clients]);

  useEffect(() => {
    let ratioToSet = -1;
    prices.forEach(({ id, ratio }) => {
      if (selectedPrice["value"] === id)
        ratioToSet = ratio;
    });
    setRatio(ratioToSet);
    setSale(handlerReplace(sale, "priceboxId", selectedPrice["value"]));
  }, [selectedPrice])

  useEffect(() => {
    setSale(handlerReplace(sale, "clientId", selectedClient["value"]));
  }, [selectedClient])

  //Se declara el manejdaro del dialog
  const handleOpen = () => setOpen(!open);


  //COMIENZA LÓGICA DE MANEJADORES DE INPUTS PARA EL STATE

  //Manejador input texto
  let handlerInputText = e => {
    let formConstruct = {
      ...sale,
      [e.target.name]: e.target.value
    }

    setSale(formConstruct)
  }
  let handlerInputNumber = e => {


    if (e.target.value) {
      let formConstruct = {
        ...sale,
        [e.target.name]: parseFloat(e.target.value)
      }
      setSale(formConstruct)

    }

  }

  //Se declara estado para abrir segundo dialogo
  const [open2, setOpen2] = useState(false)

  //Manejador del segundo dialogo
  const handleOpen2 = () => setOpen2(!open2)

  //Se crea un estado para guardar el valor de la opción
  const [lastOption, setLastOption] = useState({})

  //Manejador input select
  let handleOption = (e, propiedad) => {

    if (sale.boxesAmmount === 0 && sale.tarimasAmmount === 0) {
      //Si la cantidad de cajas y tarimas es cero se asigna el nuevo valor
      handleSetOption(e, propiedad)
    } else {

      //Si hay productos asignados

      //Se guarda el valor de la opción
      setLastOption({
        value: e,
        atribut: propiedad
      })

      //Se abre el dialogo de confirmación
      handleOpen2()
    }
  };

  //Manejador seteo de la opción
  const handleSetOption = (e, propiedad) => {

    let newConfig = {
      ...sale,
      [propiedad]: e,
    };

    setSale(newConfig);
  }

  //Manejador confirmación del dialogo
  const handleAceptChange = () => {

    //Se resetean los arrays
    handleResetArrays(lastOption.value, lastOption.atribut)

    //Se cierra el dialogo
    handleOpen2()
  }

  //Manejador resetear arrays de cajas y tarimas
  const handleResetArrays = (e, propiedad) => {

    let newConfig = {
      ...sale,
      "tarimas": [],
      "boxes": [],
      [propiedad]: e
    };

    setLastOption({})
    setSale(newConfig);
  }

  //TERMINA LÓGICA DE MANEJADORES DE INPPUTS PARA EL STATE

  //COMIENZA LOGICA PARA VALIDACION DE ETIQUETAS.............................

  //Se declara un estado para la tarima a buscar
  const [inputToFind, setInputToFind] = useState("")

  //Se declara un estado para la tarima a buscar
  const [tarimaToFind, setTarimaToFind] = useState({
    tarimaId: null
  })

  //Se declara un stado para la caja a buscar
  const [boxToFind, setBoxToFind] = useState({
    "boxId": null
  })

  //Manejador input find
  const handleFind = e => setInputToFind(e.target.value)

  //Manejador de tecla enter en inpu

  const handleEnter = (e => {
    if (e.keyCode === 13) {
      if (inputToFind !== '') {
        handleFilterLabels()
      }

    }
  })

  //Manejador de filtrado de acrónimos
  const handleFilterLabels = () => {
    let count = 0;

    acronimos.forEach(({ acronimo }) => {

      const regex = new RegExp(`\\b${acronimo}\\d+\\b`, 'i');
      const isThisLabel = regex.test(inputToFind)
      let digitsRegex;
      let digitsMatch;
      if (isThisLabel) {
        count++
        switch (acronimo) {
          case 'BOX':
            digitsRegex = new RegExp(`\\b${acronimo}(\\d+)\\b`, 'i');
            digitsMatch = inputToFind.match(digitsRegex);
            if (digitsMatch) {
              const digits = digitsMatch[1];

              setBoxToFind({
                "boxId": digits
              })
            }
            return;
          case 'TAR':
            digitsRegex = new RegExp(`\\b${acronimo}(\\d+)\\b`, 'i');
            digitsMatch = inputToFind.match(digitsRegex);
            if (digitsMatch) {
              const digits = digitsMatch[1];

              setTarimaToFind({
                tarimaId: digits
              });
            }
            return;
          case 'EMB':
            setAlertMsg(`No puedes Agregar un embarque a un sale`)
            handleOpen()
            return;
          case 'STO':
            setAlertMsg(`No puedes Agregar un Almacen a un sale`)
            handleOpen()
            return;
          case 'SST':
            setAlertMsg(`No puedes Agregar un SubAlmacen a un sale`)
            handleOpen()
            return;
        }
      }

    })

    if (count === 0) {
      setAlertMsg(`Etiqueta o código incorrecto`)
      handleOpen()
    }

    setInputToFind('')

  }

  //Al cambiar la caja a buscar se despacha la petición
  useEffect(() => {
    dispatch(findBoxes(boxToFind))
  }, [boxToFind])

  // Al cambiar la tarima a buscar se despacha la petición
  useEffect(() => {

    if (tarimaToFind.tarimaId !== '' && tarimaToFind.tarimaId !== null) {
      dispatch(findTarima(tarimaToFind.tarimaId));
    }

  }, [tarimaToFind])

  //Al cambiar la tarima filtrada se valida
  useEffect(() => {

    if (!tarimaToFind.tarimaId && !tarimaToFind.tarimaId) return;

    if (!tarima.tarima) {
      setAlertMsg(languaje.value === 'En' ? 'Pallet not founded' : 'Tarima no encontrada');
      handleOpen();
      setTarimaToFind({
        "tarimaId": null
      });
      return;
    }

    if (!tarima.cost) {
      setAlertMsg(languaje.value === 'En' ? `TAR${tarima.tarima.id} has no price` : `TAR ${tarima.tarima.id}no tiene el precio asignado`);
      handleOpen();
      setTarimaToFind({
        "tarimaId": null
      });
      return;
    }

    if (tarima.tarima.itsSell) {
      setAlertMsg(languaje.value === 'En' ? `TAR${tarima.tarima.id} has been saled` : `TAR ${tarima.tarima.id} ha sido vendida`);
      handleOpen();
      setTarimaToFind({
        "tarimaId": null
      });
      return;
    }

    handleAddTarima();

  }, [tarima])

  //Al cambiar las cajas filtradas se validan
  useEffect(() => {


    if (!boxToFind.boxId || !boxToFind.boxId) return;

    if (cajas.length === 0) {

      setAlertMsg('Caja no encontrada')

      handleOpen()
      setBoxToFind({
        "boxId": null
      })

      return;
    }

    if (cajas[0].TarimaId) {
      setAlertMsg(`BOX${cajas[0].id} se encuentra en TAR${cajas[0].TarimaId}`)
      handleOpen()
      setBoxToFind({
        "boxId": null
      })
      return;
    }

    if (!cajas[0].dollarCost) {
      setAlertMsg(`BOX${cajas[0].id} no tiene un costo asignado`)
      handleOpen()
      setBoxToFind({
        "boxId": null
      })
      return;
    }

    if (cajas[0].itsSell) {
      setAlertMsg(`BOX${cajas[0].id} ha sido vendida`)
      handleOpen()
      setBoxToFind({
        "boxId": null
      })
      return;
    }

    handleAddBox()

  }, [cajas])

  //Manejador para agregar cajas a al state
  const handleAddBox = (() => {
    if (!sale.microBoxSales.find(box => box.id === cajas[0].id)) {
      // Creamos una copia del array original y agregamos un nuevo elemento
      const nuevoArray = [{
        "boxId": cajas[0].id,
        "User": cajas[0].User,
        "height": cajas[0].height,
        "Boxammounts": cajas[0].Boxammounts,
        "dollarCost": cajas[0].dollarCost
      }, ...sale.microBoxSales];

      // Creamos una nueva copia del objeto de estado y actualizamos el array dentro de él
      const nuevoObjeto = { ...sale, microBoxSales: nuevoArray };

      // Actualizamos el estado con el nuevo objeto que contiene el nuevo array
      setSale(nuevoObjeto);

      setBoxToFind({
        "boxId": null
      })

    } else {
      setAlertMsg('Caja ya agregada a este sale')
      handleOpen()
    }

  })

  //Manejador para eliminar cjas del state
  function handleDeleteBox(key) {

    // Creamos una nueva copia del array que excluya el elemento con la key dada
    const nuevoArray = sale.microBoxSales;

    nuevoArray.splice(key, 1)

    // Creamos una nueva copia del objeto de estado y actualizamos el array dentro de él
    const nuevoObjeto = { ...sale, microBoxSales: nuevoArray };

    // Actualizamos el estado con el nuevo objeto que contiene el nuevo array
    setSale(nuevoObjeto);


  }

  //Manejador para agregar tarimas al state
  const handleAddTarima = (() => {

    if (!sale.tarimas.find(tar => tar.id === tarima.tarima.id)) {
      // Creamos una copia del array original y agregamos un nuevo elemento


      if (tarima.tarima) {
        const nuevoArray = [{
          "id": tarima.tarima.id,
          "weight": tarima.tarima.weight,
          "Boxammounts": tarima.tarima.Boxes.length,
          "User": tarima.tarima.User,
          "cost": tarima.cost
        }, ...sale.tarimas];

        // Creamos una nueva copia del objeto de estado y actualizamos el array dentro de él
        const nuevoObjeto = { ...sale, tarimas: nuevoArray };

        // Actualizamos el estado con el nuevo objeto que contiene el nuevo array
        setSale(nuevoObjeto);

        setTarimaToFind({
          tarimaId: null
        });
      }


    } else {
      setAlertMsg(`Tarima No.${tarima.id} ya agregada a este sale`)
      handleOpen()
    }

  })

  //Manekador para eliminar tarimas del state
  function handleDeleteTarima(key) {

    // Creamos una nueva copia del array que excluya el elemento con la key dada
    const nuevoArray = sale.tarimas;

    nuevoArray.splice(key, 1)

    // Creamos una nueva copia del objeto de estado y actualizamos el array dentro de él
    const nuevoObjeto = { ...sale, tarimas: nuevoArray };

    // Actualizamos el estado con el nuevo objeto que contiene el nuevo array
    setSale(nuevoObjeto);


  }
  //TERMINA LÓGICA PARA VALÑIDACIÓND DE ETIQUETAS..................................................

  //COMIENZA LA LÓGICA DE VALIDACIÓN Y PROMEDIOS...................................................

  //Se declara un state para el index del substore
  const [indexSubstore, setIndexSubstore] = useState(undefined);

  //Se declara un estado para guardar el peso total del sale
  const [totalWeight, setTotalWeight] = useState(0)

  //Se declara estado anterior

  //Al cambiar el sale se calcula el peso
  useEffect(() => {
    console.log(sale)

    totalPeso();

    handleTotalBoxesTarimas();

    handleTotalSale();

    if (sale.almacenId !== undefined) {
      setIndexSubstore(stores.findIndex((elemento) => elemento.id === parseInt(sale.almacenId)));
    }

    const tarimas = [...sale.tarimas];

    let change = false;

    tarimas.map(({ price, cost, ratio }, key) => {

      if (!price) return

      const newPrice = parseFloat(price);

      if (isNaN(newPrice)) return;


      const newRatio = newPrice / cost;

      if (newRatio !== ratio) change = true;

      const newConfig = {
        ...tarimas[key],
        ratio: newRatio
      }

      tarimas[key] = newConfig;
    })

    if (change) {

      const newConfig = handlerReplace(sale, "tarimas", tarimas);

      setSale(newConfig);
    }

    change = false;

    const cajas = [...sale.microBoxSales];


    cajas.map(({ price, dollarCost, ratio }, key) => {

      if (!price) return

      const newPrice = parseFloat(price);

      if (isNaN(newPrice)) return;


      const newRatio = newPrice / dollarCost;

      if (newRatio !== ratio) change = true;

      const newConfig = {
        ...cajas[key],
        ratio: newRatio
      }

      cajas[key] = newConfig;
    })

    if (change) {

      const newConfig = handlerReplace(sale, "microBoxSales", cajas);

      setSale(newConfig);
    }

  }, [sale])

  //Al acerce la petición de creación actualizan los mensajes
  useEffect(() => {

    if (enviado && status >= 200 && status <= 299) {
      setSale({
        "userId": login.id,
        "date": date,
        "microBoxSales": [],
        "tarimas": [],
        "totalCost": 0,
        "clientId": "",
        "totalAmmountPay": 0,
        "OrderExist": false,
        "priceboxId": 0,
        "taxAmmount": 0,
        "taxPercentage": 0,
        "ammountWTax": 0,
        "change": 0,
        "paymentMethods": [
          {
            "ammount": 0,
            "paymentMethod": "cash"
          },
          {
            "ammount": 0,
            "paymentMethod": "card"
          },
          {
            "ammount": 0,
            "paymentMethod": "transfer"
          },
        ]
      })

      setAlerta(
        <Typography color="green">
          {languaje.value === 'En' ? 'Sale successfully' : 'Venta realizada correctamente'}
        </Typography>
      );
      setTimeout(() => {
        navigate('/admin/ventas')
      }, 1000);
    } else if (enviado && status) {
      setAlerta(
        <Typography color="red">
          {languaje.value === 'En' ? 'Something went wrong' : 'Ha ocurrido un error al realizar la venta'}
        </Typography>
      );

      if (enviado) setEnviado(false)
    }

  }, [enviado, status]);

  //Variables
  const date = new Date();

  //Manejador input texto
  let handleTotalBoxesTarimas = () => {

    if (sale.tarimasAmmount !== sale.tarimas.length || sale.boxesAmmount !== sale.microBoxSales.length) {
      let formConstruct = {
        ...sale,
        tarimasAmmount: sale.tarimas.length,
        boxesAmmount: sale.microBoxSales.length
      }

      setSale(formConstruct)
    }

  }

  const handleTotalSale = () => {

    let costo = 0;
    let total = 0;
    let pago = 0;

    sale.tarimas.map(({ cost }) => {
      costo += cost;
      total += cost * ratio;
    })

    if (sale.microBoxSales) {
      sale.microBoxSales.map(({ dollarCost, price }) => {
        costo += dollarCost;
        if (!price) {
          total += dollarCost * ratio
          return
        }
        total += parseInt(price)
      })
    }

    const newTax = parseFloat(sale.taxPercentage) / 100 * total;

    if (sale.paymentMethods) {
      sale.paymentMethods.map(({ ammount }) => {
        pago += parseFloat(ammount);
      })
    }

    const newCambio = pago > total + newTax ? pago - (total + newTax) : 0;

    if (total + newTax !== sale.totalCost || sale.taxAmmount !== newTax || sale.change !== newCambio || sale.totalAmmountPay !== pago) {
      const newConfig = {
        ...sale,
        'ammountWTax': total,
        'totalAmmountPay': pago && !isNaN(pago) ? pago : 0,
        'taxAmmount': newTax,
        'totalCost': total + newTax,
        'change': newCambio && !isNaN(newCambio) ? newCambio : 0
      };

      setSale(newConfig);
    }

  }

  //Manejaor total peso
  const totalPeso = () => {

    let rSuma = 0;

    sale.microBoxSales.forEach(element => {
      if (element.height) rSuma += element.height;
    });

    sale.tarimas.forEach(element => {
      if (element.weight) rSuma += parseFloat(element.weight);
    });

    setTotalWeight(rSuma);
  }

  //Manejador de la validación
  const validacion = e => {
    e.preventDefault();
    if (!sale.priceboxId) {
      setAlerta(
        <Typography variant="paragraph" color="red">
          {languaje.value === 'En' ? 'Select a State' : 'Seleccione un Estado'}
        </Typography>
      );
      return;
    }
    if (!sale.clientId) {
      setAlerta(
        <Typography variant="paragraph" color="red">
          {languaje.value === 'En' ? 'Select a Client' : 'Seleccione un Client'}
        </Typography>
      );
      return;
    }

    if (!sale.microBoxSales.length && !sale.tarimas.length) {
      setAlerta(
        <Typography variant="paragraph" color="red">
          Debe seleccionar el almacen y subalmacen
        </Typography>
      );

      return;
    }

    setAlerta(<div />);
    dispatch(createSale(sale));
    setEnviado(true);
    dispatch({ type: actionTypes.SET_STATUS, payload: 0 })

  };


  const handlerPayMethod = (e, index) => {

    if (!isNaN(e.target.value)) {

      let newArray = [...sale.paymentMethods]

      newArray[index].ammount = e.target.value;

      let formConstruct = {
        ...sale,
        paymentMethods: newArray
      }

      setSale(formConstruct)

    }
  }
  //TERMINA LA LÓGICA DE VALIDACIÓN Y PROMEDIOS....................................................

  const handlrerSwitchEditing = (index, box) => {

    if (!box && index === editingIndex) {
      setEditingIndex(-1);
      return;
    }

    if (box && index === editingIndexBox) {
      setEditingIndexBox(-1);
      return;
    }

    if (!box)
      setEditingIndex(index);
    else
      setEditingIndexBox(index);

    const testRatio = box ? sale.microBoxSales[index].ratio : sale.tarimas[index].ratio;

    if (!testRatio) {

      const newArray = box ? sale.microBoxSales : sale.tarimas;

      const newConfig = {
        ...newArray[index],
        "ratio": ratio,
        "price": box ? ratio * newArray[index].dollarCost.toFixed(2) : ratio * newArray[index].cost.toFixed(2)
      }

      newArray[index] = newConfig;

      if (box) {
        const formConstruct = { ...sale, microBoxSales: newArray }
        setSale(formConstruct)
        return;
      }

      const formConstruct = { ...sale, tarimas: newArray }
      setSale(formConstruct)
    }
  }

  const handlerChangeCost = (e, index) => {
    let newTar = [...sale.tarimas];
    let newConfig = {
      ...newTar[index],
      'price': e.target.value // Usar el valor numérico parseado
    }
    newTar[index] = newConfig;
    newConfig = handlerReplace(sale, 'tarimas', newTar);
    setSale(newConfig);
  }

  const handlerChangeCostBox = (e, index) => {
    let newBox = [...sale.microBoxSales];
    let newConfig = {
      ...newBox[index],
      'price': e.target.value // Usar el valor numérico parseado
    }
    newBox[index] = newConfig;
    newConfig = handlerReplace(sale, 'microBoxSales', newBox);
    setSale(newConfig);
  }

  let handlerSelectPrice = selected => setSelectedPrice(selected);
  let handlerSelectClient = selected => setSelectedClient(selected);

  return (

    //Contenedor padre
    <div className="w-full">

      {/* Dialogo */}
      <Dialog open={open} handler={handleOpen} size="lg">

        {/* Encabezado del dialogo */}
        <DialogHeader className='text-md'>
          Buscando Etiqueta
        </DialogHeader>

        {/* Cuerpo del dialogo */}
        <DialogBody divider className='flex items-center justify-center
          text-indigo-900 text-xl font-medium py-10 px-5 text-center'
        >
          {alertMsg}
        </DialogBody>

        {/* Footer del dialogo */}
        <DialogFooter>

          <Button onClick={handleOpen}
            className="mt-6 bg-indigo-900 text-indigo-50 
            hover:bg-pink-900 hover:text-pink-50
            transition-all duration-300"
          >

            <span>
              {languaje.value === 'En' ? 'Ok!' : '¡Entendido!'}
            </span>

          </Button>

        </DialogFooter>
      </Dialog>

      {/* Contenedor del card */}
      <div className="flex justify-center items-center w-full">

        <Card className="gray-50 px-5 py-5 w-full mt-10 " shadow={true}>

          <div>
            {/* Titulo del card */}
            <Typography variant="h4" className="text-pink-700">
              Art•Mex Imports Corp
            </Typography>

            {/* Titulo del formulario */}
            <Typography color="gray" className="mt-1 text-indigo-900 font-bold text-lg">
              {languaje.value === 'En' ? 'Sale' : 'Venta'}
            </Typography>
          </div>


          {/* Contenedor formulario */}
          <div className="my-2 border-y-gray-300 border-y py-3">

            {/* Formulario del sale */}
            <form className=" mb-2 w-full ">

              {/* Contenedor contenido formulario */}
              <div className="mb-4 w-full flex flex-col gap-6">

                {/* Campo de observaciones */}
                <fieldset>
                  {/* Titulo de observaciones */}
                  <legend className="text-indigo-900 w-full mb-4">
                    {
                      languaje.value === 'En'

                        ?

                        'Sale State'

                        :

                        'Estado de venta'
                    }
                  </legend>

                  {/* Contenedor de campos */}
                  <div className="flex flex-col items-left lg:flex-row lg:items-center
                    justify-center gap-2 md:justify-start md:items-baseline lg:gap-10 flex-wrap"
                  >

                    <div className="w-[250px]">
                      <Select options={optionPrices} className={selectStyle} value={selectedPrice} isDisabled={sale.microBoxSales.length || sale.tarimas.length}
                        onChange={handlerSelectPrice} placeholder={languaje.value === 'En' ? 'State' : 'Estado'}
                        noOptionsMessage={() => { languaje.value === 'En' ? 'Assign some price by state' : 'Asigna alagún precio por estado' }}
                      />
                    </div>

                    <div className="w-[250px]">
                      <Select options={optionClients} className={selectStyle} value={selectedClient}
                        onChange={handlerSelectClient} placeholder={languaje.value === 'En' ? 'Client' : 'Cliente'}
                        noOptionsMessage={() => { languaje.value === 'En' ? 'No Clients Avalible' : 'No hay Clientes Aún' }}
                      />
                    </div>

                    <Checkbox
                      color="indigo"
                      label={
                        languaje.value === 'En' ?
                          ' Sale corresponding to an order' :
                          'Venta correspóndiente a un pedido'
                      }
                      onChange={e => setSale(handlerReplace(sale, "OrderExist", e.target.checked))}
                    />

                    {
                      sale.OrderExist &&
                      <Typography variant="small" className="max-w-[300px] font-semibold text-pink-800/75">
                        <span className="text-lg">{languaje.value === 'En' ? 'Note:' : 'Nota:'}</span>
                        {
                          languaje.value === 'En' ?
                            `If the sale is assigned to an order and 
                            you want to add additional boxes or pallets 
                            to this order, you must
                            generated in two different sales`:
                            `Si la venta está asignada a un pedido y quieres 
                            agregar cajas o tarimas adicionales a este pedido debe 
                            generarse en dos ventas distintas `
                        }
                      </Typography>
                    }




                  </div>
                </fieldset>

                {/* Campo de cajas y tarimas */}
                <fieldset>

                  {/* titulo del campo */}
                  <legend className="text-indigo-900 w-full mb-4">
                    {languaje.value === 'En' ? 'Boxes & Pallets' : 'Cajas y tarimas'}
                  </legend>

                  {/* Contenedor inputs */}
                  <div className="flex flex-col-reverse items-center md:flex-row 
                    justify-center gap-2 md:justify-start md:items-baseline lg:gap-10">

                    {/* contenedor inputs izquierdos */}
                    <div className="flex w-full md:w-2/5 mb-5 justify-betwen flex-col items-center gap-4">

                      {/* input de etiqueta */}
                      <Input label={ratio === -1 ? languaje.value === "En" ? "Choose State" : 'Elija el estado' : languaje.value === "En" ? "Scann QR" : "Escanne Qr"}
                        value={inputToFind} size="lg" disabled={ratio === -1}
                        onChange={e => handleFind(e)} color="indigo"
                        onKeyDown={e => handleEnter(e)}
                      />
                    </div>

                    {/* Contenedor resumen derecho */}
                    <div className="flex w-full md:w-2/5 mb-5 justify-betwen 
                      flex-col md:flex-row items-end px-3 md:items-center gap-4"
                    >
                      {/* Peso embarque */}
                      <Typography>
                        <span className='pl-2 font-medium text-3xl'>
                          {totalWeight.toFixed(3)}
                        </span>
                        Kg
                      </Typography>

                      {/* Numero de cajas */}
                      <Typography>
                        <span className='pl-2 font-medium text-3xl'>
                          {sale.boxesAmmount}
                        </span>
                        {languaje.value === 'En' ? 'Boxes' : 'Cajas'}
                      </Typography>
                      {/* Numero de tarimas */}
                      <Typography>
                        <span className='pl-2 font-medium text-3xl'>
                          {sale.tarimasAmmount}
                        </span>
                        {languaje.value === 'En' ? 'Pallets' : 'tarimas'}
                      </Typography>
                    </div>
                  </div>
                </fieldset>
              </div>
            </form>
          </div>

          {/* Contenedor tablas */}
          <div className="overflow-x-scroll">

            {/* Tabla de cajas */}
            <table className="w-full table-fixed">

              {/* Encabezado de tabla */}
              <thead>

                {/* Fila del encabezado */}
                <tr>

                  {/* Seitera el array con los titulos */}
                  {[
                    languaje.value === "En" ? "Box" : "Caja",
                    languaje.value === "En" ? "Descrption" : "Descripción",
                    languaje.value === "En" ? "Price" : "Precio"
                  ].map((el, key) => (
                    <th className="border-b border-blue-gray-50 
                        py-3 px-5 text-left" key={key}
                    >
                      <Typography className="text-[11px] font-bold uppercase
                            text-blue-gray-400" variant="small"
                      >
                        {el}
                      </Typography>
                    </th>
                  ))}
                </tr>
              </thead>

              {/* Cuerpo de la tabla */}
              <tbody>

                {sale.microBoxSales.map(({ boxId, dollarCost, height, Boxammounts, ratio: indexRatio, price }, key) => {

                  const className = `py-3 px-5 ${key === sale.microBoxSales.length - 1
                      ? ""
                      : "border-b border-blue-gray-50"
                    }`;

                  const contentClass = "flex items-center gap-1"
                  return (

                    // fila de caja
                    <tr key={key} className={!key && 'bg-green-500/10'}>

                      {/* Campo Id y nombre */}
                      <td className={className}>

                        <div className={contentClass}>
                          <FaTimes
                            onClick={e => handleDeleteBox(key)}
                            className='text-red-700/50
                              hover:text-red-600 hover:cursor-pointer'
                          />
                          <Typography variant="small"
                            className="font-semibold text-indigo-900"
                          >
                            BOX{boxId}
                          </Typography>

                        </div>

                      </td>

                      {/* Campo de productos */}
                      <td className={className}>

                        <div className={`flex items-start gap-1`}>
                          <img
                            src={Boxammounts[0].Product ? Boxammounts[0].Product.imageProduct : ""}
                            alt="Producto"
                            className="w-8 h-8"
                          />
                          <div>
                            {
                              Boxammounts.map(({ Product }, key) => (
                                <Typography key={key} className=" text-indigo-900 text-xs">
                                  {Product.name.replaceAll('@', ' ')}
                                </Typography>
                              ))
                            }
                          </div>
                        </div>
                      </td>

                      {/* Campo peso */}
                      <td className={`${className} `}>

                        <div className={contentClass}>
                          {
                            editingIndexBox === key

                              ?

                              <div className="w-16 overflow-hidden">

                                {/* input de etiqueta */}
                                <Input label={languaje.value === 'En' ? '' : ''} name="taxPercentage"
                                  value={indexRatio ? price : (dollarCost * ratio).toFixed(2)} size="md" variant='standard'
                                  onChange={e => handlerChangeCostBox(e, key)} color="indigo" error={indexRatio <= 1}
                                />
                              </div>

                              :

                              <Typography className={` ${indexRatio <= 1 ? 'text-red-900' : 'text-indigo-900'} font-bold `}>
                                {indexRatio ? parseFloat(price).toFixed(2) : (dollarCost * ratio).toFixed(2)}
                              </Typography>
                          }
                          <span className="font-light">
                            Usd
                          </span>
                          <div>
                            <FaEdit
                              className=" text-gray-500/90 hover:text-gray-300/90 transition-all duration-200"
                              onClick={e => handlrerSwitchEditing(key, true)}
                            />
                          </div>

                        </div>

                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {/* Tabla tarimas */}
            <table className="w-full table-fixed">

              {/* Cabezera de tabla */}
              <thead>

                {/* Fila de la cabecera */}
                <tr>

                  {/* Se itrean los titulos */}
                  {[
                    languaje.value === "En" ? "Pallet" : "Tarima",
                    languaje.value === "En" ? "Boxes" : "Cajas",
                    languaje.value === "En" ? "Price" : "Precio"
                  ].map((el, key) => (

                    <th className="border-b border-blue-gray-50 
                      py-3 px-5 text-left" key={key}
                    >
                      <Typography className="text-[11px] font-bold uppercase 
                        text-blue-gray-400" variant="small"
                      >
                        {el}
                      </Typography>
                    </th>
                  ))}
                </tr>
              </thead>

              {/* Cuerpo de la tabla */}
              <tbody>

                {/* Se iteran las tarimas */}
                {sale.tarimas.map(({ id, cost, weight, Boxammounts, ratio: indexRatio, price }, key) => {

                  const className = `py-3 px-5 ${key === sale.tarimas.length - 1
                      ? ""
                      : "border-b border-blue-gray-50"
                    }`;
                  const contentClass = "flex items-center gap-1"
                  // Return del array
                  return (

                    // Se declara la fila de la tarima
                    <tr key={key} className={!key && 'bg-green-500/10'}>

                      {/* Campo id y nombre */}
                      <td className={className}>

                        <div className={contentClass}>
                          <FaTimes
                            onClick={e => handleDeleteTarima(key)}
                            className='text-red-700/50
                              hover:text-red-600 hover:cursor-pointer'
                          />
                          <Typography variant="small"
                            className="font-semibold text-indigo-900"
                          >
                            TAR{id}
                          </Typography>

                        </div>
                      </td>

                      {/* Campo cantidad de cajas */}
                      <td className={className}>

                        <Typography className=" text-indigo-900">
                          {Boxammounts} {languaje.value === 'En' ? 'Boxes' : 'Cajas'}
                        </Typography>

                      </td>

                      {/* Campo peso */}
                      <td className={className}>

                        <div className={contentClass}>

                          {
                            editingIndex === key

                              ?

                              <div className="w-16 overflow-hidden">

                                {/* input de etiqueta */}
                                <Input label={languaje.value === 'En' ? '' : ''} name="taxPercentage"
                                  value={indexRatio ? price : (cost * ratio).toFixed(2)} size="md" variant='standard'
                                  onChange={e => handlerChangeCost(e, key)} color="indigo" error={indexRatio <= 1}
                                />
                              </div>

                              :

                              <Typography className={` ${indexRatio <= 1 ? 'text-red-900' : 'text-indigo-900'} font-bold `}>
                                {indexRatio ? parseFloat(price).toFixed(2) : (cost * ratio).toFixed(2)}
                              </Typography>
                          }


                          <span className="font-light">
                            Usd
                          </span>
                          <div className="hover:cursor-pointer">

                            <FaEdit
                              className=" text-gray-500/90 hover:text-gray-300/90 transition-all duration-200"
                              onClick={e => handlrerSwitchEditing(key, false)}
                            />
                          </div>
                        </div>

                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <CardFooter className="grid  w-full gap-4 ">

            <ul className=" w-full">
              <li className="flex items-center justify-end gap-2 ">
                <Typography className="text-indigo-900">
                  Sub Total:
                </Typography>
                <Typography variant="h5" className="text-indigo-900">
                  {sale.ammountWTax && sale.ammountWTax.toFixed(2)}
                </Typography>
                <Typography className="text-indigo-900">
                  Usd
                </Typography>
              </li>
              <li className="flex items-baseline justify-end gap-2 ">
                <Typography className="text-indigo-900">
                  Taxes:
                </Typography>
                {/* contenedor inputs izquierdos */}
                <div className="w-20 overflow-hidden">

                  {/* input de etiqueta */}
                  <Input label={languaje.value === 'En' ? '' : ''} name="taxPercentage"
                    value={sale.taxPercentage} size="md" variant='standard'
                    onChange={e => handlerInputNumber(e)} color="indigo"
                  />
                </div>
                <Typography className="text-indigo-900">
                  %
                </Typography>
              </li>
              <li className="flex items-center justify-end gap-2 ">
                <Typography className="text-indigo-900">
                  Tax Total:
                </Typography>
                <Typography variant="h5" className="text-indigo-900">
                  {sale.taxAmmount && sale.taxAmmount.toFixed(2)}
                </Typography>
                <Typography className="text-indigo-900">
                  Usd
                </Typography>
              </li>
              <li className="flex items-center justify-end gap-2 ">
                <Typography className="text-indigo-900">
                  Total:
                </Typography>
                <Typography variant="h5" className="text-indigo-900">
                  {sale.totalCost && sale.totalCost.toFixed(2)}
                </Typography>
                <Typography className="text-indigo-900">
                  Usd
                </Typography>
              </li>
            </ul>

            <div className='w-full '>
              <ul className="flex w-fit flex-col items-end">

                <li className='w-full'>
                  <Typography variant="h5" className="text-pink-900">
                    {languaje.value === 'En' ? 'Payment.' : 'Pago.'}
                  </Typography>
                </li>
                <li className="flex items-baseline justify-start gap-2 ">
                  <Typography className="text-indigo-900 font-semibold">
                    {languaje.value === 'En' ? 'Cash:' : 'Efectivo:'}
                  </Typography>
                  {/* contenedor inputs izquierdos */}
                  <div className="w-40 overflow-hidden">

                    {/* input de etiqueta */}
                    <Input label={languaje.value === 'En' ? '' : ''} name="cash"
                      value={sale.paymentMethods && sale.paymentMethods[0].ammount} size="md" variant='standard'
                      onChange={e => handlerPayMethod(e, 0)} color="indigo"
                    />
                  </div>
                  <Typography className="text-indigo-900">
                    Usd
                  </Typography>
                </li>
                <li className="flex items-baseline justify-start gap-2 ">
                  <Typography className="text-indigo-900 font-semibold">
                    {languaje.value === 'En' ? 'Card:' : 'Tarjeta:'}
                  </Typography>
                  {/* contenedor inputs izquierdos */}
                  <div className="w-40 overflow-hidden">

                    {/* input de etiqueta */}
                    <Input label={languaje.value === 'En' ? '' : ''} name="card"
                      value={sale.paymentMethods && sale.paymentMethods[1].ammount} size="md" variant='standard'
                      onChange={e => handlerPayMethod(e, 1)} color="indigo"
                    />
                  </div>
                  <Typography className="text-indigo-900">
                    Usd
                  </Typography>
                </li>
                <li className="flex items-baseline justify-start gap-2 ">
                  <Typography className="text-indigo-900 font-semibold">
                    {languaje.value === 'En' ? 'Transfer:' : 'Transferencia:'}
                  </Typography>
                  {/* contenedor inputs izquierdos */}
                  <div className="w-40 overflow-hidden">

                    {/* input de etiqueta */}
                    <Input label={languaje.value === 'En' ? '' : ''} name="transfer"
                      value={sale.paymentMethods && sale.paymentMethods[2].ammount} size="md" variant='standard'
                      onChange={e => handlerPayMethod(e, 2)} color="indigo"
                    />
                  </div>
                  <Typography className="text-indigo-900">
                    Usd
                  </Typography>
                </li>
                <li className="flex items-center justify-start mt-4 gap-2 ">
                  <Typography className="text-indigo-900">
                    {languaje.value === 'En' ? 'Total Payed:' : 'Total Pagado:'}
                  </Typography>
                  <Typography variant="h5" className="text-indigo-900">
                    {sale.totalAmmountPay && sale.totalAmmountPay.toFixed(2)}
                  </Typography>
                  <Typography className="text-indigo-900">
                    Usd
                  </Typography>
                </li>
                <li className="flex items-center justify-start  gap-2 ">
                  <Typography className="text-indigo-900">
                    {languaje.value === 'En' ? 'Change:' : 'Cambio:'}
                  </Typography>
                  <Typography variant="h5" className="text-indigo-900">
                    {sale.change && sale.change.toFixed(2)}
                  </Typography>
                  <Typography className="text-indigo-900">
                    Usd
                  </Typography>
                </li>
              </ul>
            </div>


            <div className="h-12 w-full">
              {alerta}
            </div>


            <div className="h-12 w-full flex justify-end">
              {
                !loading

                  ?

                  <Button className=" bg-indigo-900 text-indigo-50 
                  hover:bg-pink-900 hover:text-pink-50
                  transition-all duration-300" disabled={enviado}
                    onClick={e => validacion(e)}
                  >
                    {languaje.value === "En" ? "Sell" : "Vender"}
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