//Importaciones de los hooks
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { testObservation } from '@/helpers/helpersForm';

//Importaciones de los componentes
import FormChofer from '../components/FormChofer';
import FormTrailer from './FormTrailer';

//Importaciones de las actioncreates
import { allChoferes } from '@/redux/actions/choferes/choferesActions';
import { clearTarima, findTarima } from '@/redux/actions/tarimas/tarimasActions';
import { allTrailers } from '@/redux/actions/trailers/trailersActions';
import { createTraspaleoInterno } from '@/redux/actions/traspaleos/traspaleosActions';
import { findBoxes } from '../redux/actions/boxes/boxesActions';
import { getAllStores } from '../redux/actions/stores/storesActions';

// Importaciones de material-taildwind
import {
  Button,
  Card,
  CardFooter,
  Chip,
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
  Input,
  Option,
  Select,
  Spinner,
  Typography
} from "@material-tailwind/react";

//IMportaciones de react-icons/fa
import { actionTypes } from '@/redux/constants/action-types';
import {
  FaCheckCircle,
  FaQuestionCircle
} from 'react-icons/fa';
import BoxesTarimaTable from './BoxesTarimaTable';

export default function FormTraspaleoNacional(props) {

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
  const choferes = useSelector(state => state.allChoferes);
  const trailers = useSelector(state => state.allTrailers);
  const loading = useSelector(state => state.loading);
  const languaje = useSelector(state => state.languaje);

  //Se crea una nueva fecha
  const date = new Date();


  //Se declaran los states para el Dialog
  const [open, setOpen] = useState(false);
  const [alertMsg, setAlertMsg] = useState('');

  //Se declara el manejdaro del dialog
  const handleOpen = () => setOpen(!open);

  //Se declara el traspaleo a realizar
  const [traspaleo, setTraspaleo] = useState({});

  //Se despachan los almacenes
  useEffect(() => {

    dispatch(getAllStores());
    dispatch(clearTarima());
    dispatch(allChoferes());
    dispatch(allTrailers());

    const storedTraspaleo = localStorage.getItem("traspaleoNacional");
    const parsedTraspaleo = JSON.parse(storedTraspaleo);

    console.log(parsedTraspaleo);

    const setNewDate = {
      ...parsedTraspaleo,
      'date': new Date(),
      "typeTrip": props.export ? "export" : "nacional"
    }

    if (parsedTraspaleo) {
      setTraspaleo(setNewDate);
      return;
    }

    setTraspaleo({
      "boxes": [],
      "tarimas": [],
      "userId": login.id,
      "choferId": undefined,
      "trailerId": undefined,
      "almacenId": undefined,
      "depositStoreId": undefined,
      "observations": "",
      "date": date,
      "typeTrip": props.export ? "export" : "nacional",
      "tarimasAmmount": 0,
      "boxesAmmount": 0,
      "totalWeight": 0
    })


  }, [])


  const [observaciones, setObservaciones] = useState(false)

  //Se declara une stado la ala alerta
  const [alerta, setAlerta] = useState(<div></div>);
  const [enviado, setEnviado] = useState(false);
  const [consultado, setConsultado] = useState(false)
  const [loader, setLoader] = useState(null);


  //COMIENZA LÓGICA DE MANEJADORES DE INPUTS PARA EL STATE

  //Manejador input texto
  let handlerInputText = e => {
    let formConstruct = {
      ...traspaleo,
      [e.target.name]: e.target.value
    }

    setTraspaleo(formConstruct)
  }

  //Se declara estado para abrir segundo dialogo
  const [open2, setOpen2] = useState(false)

  //Manejador del segundo dialogo
  const handleOpen2 = () => setOpen2(!open2)

  //Se crea un estado para guardar el valor de la opción
  const [lastOption, setLastOption] = useState({})

  //Manejador input select
  let handleOption = (e, propiedad) => {

    if (traspaleo.boxesAmmount === 0 && traspaleo.tarimasAmmount === 0) {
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
      ...traspaleo,
      [propiedad]: e,
    };

    setTraspaleo(newConfig);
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
      ...traspaleo,
      "tarimas": [],
      "boxes": [],
      [propiedad]: e
    };

    setLastOption({})
    setTraspaleo(newConfig);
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
            setAlertMsg(`No puedes Agregar un embarque a un Traspaleo`)
            handleOpen()
            return;
          case 'STO':
            setAlertMsg(`No puedes Agregar un Almacén a un Traspaleo`)
            handleOpen()
            return;
          case 'SST':
            setAlertMsg(`No puedes Agregar un Su-Almacén a un Traspaleo`)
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
      dispatch(findTarima(tarimaToFind.tarimaId))
    }

  }, [tarimaToFind])

  //Al cambiar la tarima filtrada se valida
  useEffect(() => {
    console.log(tarima)
    if (tarimaToFind.tarimaId !== '' && tarimaToFind.tarimaId !== null) {
      if (tarima.message === "La tarima no existe") {
        setAlertMsg('Tarima no encontrada')
        handleOpen()
        setTarimaToFind({
          "tarimaId": null
        })
      } else if (tarima.tarima.TransitId !== null) {
        setAlertMsg(`La tarima TAR${tarima.tarima.id} Se encuentra en tránsito`)
        handleOpen()
        setTarimaToFind({
          "tarimaId": null
        })
      } else if (traspaleo.almacenId === undefined) {

        setAlertMsg(`No se ha seleccionado Almacén Origen`)
        handleOpen()
        setTarimaToFind({
          "tarimaId": null
        })
      } else if (traspaleo.depositStoreId === undefined) {

        setAlertMsg(`No se ha seleccionado Almacén Destino`)
        handleOpen()
        setTarimaToFind({
          "tarimaId": null
        })
      } else if (traspaleo.depositStoreId === traspaleo.almacenId) {

        setAlertMsg(`El Almacén origen y destino no puede ser el mismo`)
        handleOpen()
        setTarimaToFind({
          "tarimaId": null
        })
      } else if (tarima.tarima.Substore.Store.id.toString() === traspaleo.depositStoreId) {
        setAlertMsg(`La tarima TAR${tarima.tarima.id} Ya se encuentra en el Almacén destino`)
        handleOpen()
        setTarimaToFind({
          "tarimaId": null
        })
      } else if (tarima.tarima.Substore.Store.id.toString() !== traspaleo.almacenId) {

        setAlertMsg(`La tarima TAR${tarima.tarima.id} NO se encuentra en el Almacén de origen`)
        handleOpen()
        setTarimaToFind({
          "tarimaId": null
        })
      } else {
        handleAddTarima()
      }
    }
  }, [tarima])

  //Al cambiar las cajas filtradas se validan
  useEffect(() => {

    if (boxToFind.boxId !== '' && boxToFind.boxId !== null) {
      if (cajas.length === 0) {
        setAlertMsg(languaje.value === 'En' ? 'Box not founded' : 'Caja no encontrada')
        handleOpen()
        setBoxToFind({
          "boxId": null
        })
      } else {
        if (cajas[0].TarimaId) {
          setAlertMsg(`La caja BOX${cajas[0].id} se encuentra en la tarima TAR${cajas[0].TarimaId}`)
          handleOpen()
          setBoxToFind({
            "boxId": null
          })
        } else if (traspaleo.almacenId === undefined) {

          setAlertMsg(`No se ha seleccionado Almacén Origen`)
          handleOpen()
          setTarimaToFind({
            "tarimaId": null
          })
        } else if (traspaleo.depositStoreId === undefined) {

          setAlertMsg(`No se ha seleccionado Almacén Destino`)
          handleOpen()
          setTarimaToFind({
            "tarimaId": null
          })
        } else if (traspaleo.depositStoreId === traspaleo.almacenId) {

          setAlertMsg(`El Almacén origen y destino no puede ser el mismo`)
          handleOpen()
          setTarimaToFind({
            "tarimaId": null
          })
        } else if (cajas[0].Substore === null) {
          setAlertMsg(`La caja BOX${cajas[0].id} Se encuentra en tránsito`)
          handleOpen()
          setBoxToFind({
            "boxId": null
          })
        } else if (cajas[0].Substore.Store.id.toString() === traspaleo.depositStoreId) {
          setAlertMsg(`La caja BOX${cajas[0].id} Ya se encuentra en el Almacén destino`)
          handleOpen()
          setBoxToFind({
            "boxId": null
          })
        } else if (cajas[0].Substore.Store.id.toString() !== traspaleo.almacenId) {
          setAlertMsg(`La caja BOX${cajas[0].id} No se encuentra en el Almacén de origen`)
          handleOpen()
          setBoxToFind({
            "boxId": null
          })
        } else {
          handleAddBox()
        }

      }
    }

  }, [cajas])

  //Manejador para agregar cajas a al state
  const handleAddBox = (() => {

    if (!traspaleo.boxes.find(box => box.id === cajas[0].id)) {

      // Creamos una copia del array original y agregamos un nuevo elemento
      const nuevoArray = [...traspaleo.boxes, cajas[0]];

      // Creamos una nueva copia del objeto de estado y actualizamos el array dentro de él
      const nuevoObjeto = { ...traspaleo, boxes: nuevoArray };

      // Actualizamos el estado con el nuevo objeto que contiene el nuevo array
      setTraspaleo(nuevoObjeto);

      setBoxToFind({
        "boxId": null
      })

    } else {
      setAlertMsg('Caja ya agregada a este Traspaleo')
      handleOpen()
    }

  })

  //Manejador para eliminar cjas del state
  function handleDeleteBox(key) {

    // Creamos una nueva copia del array que excluya el elemento con la key dada
    const nuevoArray = traspaleo.boxes;

    nuevoArray.splice(nuevoArray.length - 1 - key, 1)

    // Creamos una nueva copia del objeto de estado y actualizamos el array dentro de él
    const nuevoObjeto = { ...traspaleo, boxes: nuevoArray };

    // Actualizamos el estado con el nuevo objeto que contiene el nuevo array
    setTraspaleo(nuevoObjeto);


  }

  //Manejador para agregar tarimas al state
  const handleAddTarima = (() => {

    if (!traspaleo.tarimas.find(tar => tar.id === tarima.tarima.id)) {
      // Creamos una copia del array original y agregamos un nuevo elemento
      const nuevoArray = [{
        "id": tarima.tarima.id,
        "weight": tarima.tarima.weight,
        "Boxammounts": tarima.tarima.Boxes.length,
        "User": tarima.tarima.User
      }, ...traspaleo.tarimas];

      // Creamos una nueva copia del objeto de estado y actualizamos el array dentro de él
      const nuevoObjeto = { ...traspaleo, tarimas: nuevoArray };

      // Actualizamos el estado con el nuevo objeto que contiene el nuevo array
      setTraspaleo(nuevoObjeto);

      setTarimaToFind({
        tarimaId: null
      });

    } else {
      setAlertMsg(`Tarima No.${tarima.tarima.id} ya agregada a este Traspaleo`)
      handleOpen()
    }

  })

  //Manekador para eliminar tarimas del state
  function handleDeleteTarima(key) {

    // Creamos una nueva copia del array que excluya el elemento con la key dada
    const nuevoArray = traspaleo.tarimas;

    nuevoArray.splice(key, 1)

    // Creamos una nueva copia del objeto de estado y actualizamos el array dentro de él
    const nuevoObjeto = { ...traspaleo, tarimas: nuevoArray };

    // Actualizamos el estado con el nuevo objeto que contiene el nuevo array
    setTraspaleo(nuevoObjeto);


  }
  //TERMINA LÓGICA PARA VALÑIDACIÓND DE ETIQUETAS..................................................

  //COMIENZA LA LÓGICA DE VALIDACIÓN Y PROMEDIOS...................................................

  //Se declara un state para el index del substore
  const [indexSubstore, setIndexSubstore] = useState(undefined);

  //Se declara un estado para guardar el peso total del traspaleo
  const [totalWeight, setTotalWeight] = useState(0)

  //Se Declara una variable para invertir las cajas
  const [boxesReverse, setBoxesReverse] = useState([]);

  //Se declara estado anterior

  //Al cambiar el traspaleo se calcula el peso
  useEffect(() => {

    console.log(traspaleo);

    if (traspaleo.date) {
      localStorage.setItem("traspaleoNacional", JSON.stringify(traspaleo));
      totalPeso();
      handleTotalBoxesTarimas();
    }


    if (traspaleo.depositStoreId !== undefined) {
      setIndexSubstore(stores.findIndex((elemento) => elemento.id === parseInt(traspaleo.depositStoreId)))
    }

    if (traspaleo.observations !== "")
      setObservaciones(testObservation(traspaleo.observations));
    else
      setObservaciones(true);


    if (traspaleo.boxes) {
      const newArray = [...traspaleo.boxes].reverse();

      setBoxesReverse(newArray)
    }

  }, [traspaleo])

  //Manejador input texto
  let handleTotalBoxesTarimas = () => {

    let rSuma = 0;

    traspaleo.boxes.forEach(element => {
      if (element.height) rSuma += element.height;
    });

    traspaleo.tarimas.forEach(element => {
      if (element.weight) rSuma += parseFloat(element.weight);
    });

    if (traspaleo.tarimasAmmount !== traspaleo.tarimas.length || traspaleo.boxesAmmount !== traspaleo.boxes.length
      || rSuma.toFixed(3) !== traspaleo.totalWeight) {
      let formConstruct = {
        ...traspaleo,
        tarimasAmmount: traspaleo.tarimas.length,
        boxesAmmount: traspaleo.boxes.length,
        totalWeight: rSuma.toFixed(3)
      }

      console.log(rSuma)

      setTraspaleo(formConstruct)
    }

  }

  //Manejaor total peso
  const totalPeso = () => {

    let rSuma = 0;

    traspaleo.boxes.forEach(element => {
      if (element.height) rSuma += element.height;
    });

    traspaleo.tarimas.forEach(element => {
      if (element.weight) rSuma += parseFloat(element.weight);
    });

    setTotalWeight(rSuma.toFixed(3));
  }

  //Estado para abrir dialogo de confirmación
  const [openConfirm, setOpenConfirm] = useState(false);

  //Manejador dialogo confirmación
  const handleOpenConfirm = () => setOpenConfirm(!openConfirm);

  //Manejador de la validación
  const validacion = e => {
    e.preventDefault();
    if (Object.values(traspaleo).includes(undefined)) {

      let msgs = [];
      if (traspaleo.depositStoreId === undefined || traspaleo.depositStoreId === "")
        msgs.push("No ha seleccionado un Almacén destino")

      if (traspaleo.almacenId === undefined || traspaleo.almacenId === "")
        msgs.push("No ha seleccionado el Almacén de origen")

      if (traspaleo.choferId === undefined || traspaleo.choferId === "")
        msgs.push("No ha seleccionado al chofer")

      if (traspaleo.trailerId === undefined || traspaleo.trailerId === "")
        msgs.push("No ha elegido un trailer")
      setAlerta(
        <div className='flex flex-col items-start gap-2'>
          {
            msgs.map((el, key) => (
              <Typography variant="paragraph" color="red" key={key}>
                {el}
              </Typography>
            ))
          }
        </div>

      );

    } else {

      if (traspaleo.boxes.length === 0 && traspaleo.tarimas.length === 0) {
        setAlerta(
          <Typography variant="paragraph" color="red">
            El traspaleo no puede estár vacio
          </Typography>
        );
      } else {
        setAlerta(<div />)
        handleOpenConfirm()
      }
    }
  };

  //Manejador para crear el traspaleo
  const handleCreateTraspaleo = () => {
    dispatch({ type: actionTypes.SET_STATUS, payload: 0 })

    let newConfig = [...traspaleo.boxes];
    let cleanBoxes = []

    newConfig.map(({ id }) => {
      cleanBoxes.push({ id: id });
    })

    newConfig = [...traspaleo.tarimas];
    let cleanTarimas = [];

    newConfig.map(({ id }) => {
      cleanTarimas.push({ id: id });
    })

    const toSend = {
      ...traspaleo,
      boxes: cleanBoxes,
      tarimas: cleanTarimas
    }



    console.log(toSend);

    dispatch(createTraspaleoInterno(toSend));
    setEnviado(true);

    setOpenConfirm()
  }

  //Al consultar caja o tarima se actualizan los mensajes
  useEffect(() => {
    setTimeout(() => {
      if (consultado && status >= 200 && status <= 299) {

        setAlerta(
          <Typography variant="paragraph" color="green">
            La tarima se ha creado exitosamente.
          </Typography>
        );
      } else if (consultado && status) {
        setAlerta(
          <Typography variant="paragraph" color="red">
            Ha ocurrido un error al consulatar la tarima.
          </Typography>
        );
      }
    }, 100);

  }, [consultado, status]);

  //Al acerce la petición de creación actualizan los mensajes
  useEffect(() => {
    setTimeout(() => {
      if (enviado && status >= 200 && status <= 299) {
        setTraspaleo({
          "boxes": [],
          "tarimas": [],
          "userId": login.id,
          "choferId": undefined,
          "trailerId": undefined,
          "almacenId": undefined,
          "depositStoreId": undefined,
          "observations": "",
          "date": date,
          "typeTrip": props.export ? "export" : "nacional",
          "tarimasAmmount": 0,
          "boxesAmmount": 0,
          "totalWeight": 0
        })

        setAlerta(
          <Typography color="green">
            El traspaleo Interno se ha creado exitosamente.
          </Typography>
        );
        if (enviado) setEnviado(false)
        setTimeout(() => {
          navigate('/admin/traspaleo')
        }, 1500);
      } else if (enviado && status) {
        setAlerta(
          <Typography color="red">
            Ha ocurrido un error al crear el Traspaleo.
          </Typography>
        );

        if (enviado) setEnviado(false)

      }
    }, 100);

  }, [enviado, status]);

  //TERMINA LA LÓGICA DE VALIDACIÓN Y PROMEDIOS....................................................

  //INICIA LA LÓGICA PARA MOSTRAR EL DIALOGO DE CREACIÓN DE CHOFER.................................

  //Se crea un estado para abriri el cuadro de dialogo
  const [openChofer, setOpenChofer] = useState(false);

  //Se crea el manejador para abrir el formulario del chofer
  const handlerOpenChofer = () => setOpenChofer(!openChofer)

  //Al cerrarce el dialogo de choferes se actualizan los choferes
  useEffect(() => {
    if (!openChofer) dispatch(allChoferes())
  }, [openChofer])

  //TERMINA LA LÓGICA PARA MOSTRAR EL DIALOGO DE CREACIÓN DE CHOFER.................................

  //INICIA LA LÓGICA PARA MOSTRAR EL DIALOGO DE CREACIÓN DE TRAILER.................................

  //Se crea un estado para abriri el cuadro de dialogo
  const [openTrailer, setOpenTrailer] = useState(false);

  //Se crea el manejador para abrir el formulario del chofer
  const handlerOpenTrailer = () => setOpenTrailer(!openTrailer)

  //Al cerrarce el dialogo de choferes se actualizan los choferes
  useEffect(() => {
    if (!openTrailer) dispatch(allTrailers())
  }, [openTrailer])

  //TERMINA LA LÓGICA PARA MOSTRAR EL DIALOGO DE CREACIÓN DE TRAILER.................................
  return (

    //Contenedor padre
    <div className="w-full">

      {/* Formulario de chofer */}
      <FormChofer open={openChofer} handlerOpen={handlerOpenChofer} />

      {/* formulario de trailer */}
      <FormTrailer open={openTrailer} handlerOpen={handlerOpenTrailer} />

      {/* Dialogo */}
      <Dialog open={open} handler={handleOpen} size="lg">

        {/* Encabezado del dialogo */}
        <DialogHeader className='text-md'>
          {languaje.value === 'En' ? 'Searching Label' : 'Buscando Etiqueta'}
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
              {languaje.value === 'En' ? 'Understood!' : '¡Entendido!'}
            </span>

          </Button>

        </DialogFooter>
      </Dialog>

      {/* Dialogo2 */}
      <Dialog open={open2} handler={handleOpen2} size="lg">

        {/* Encabezado del dialogo */}
        <DialogHeader className='text-md'>
          Cambiando  de Almacén
        </DialogHeader>

        {/* Cuerpo del dialogo */}
        <DialogBody divider className='flex flex-col items-center gap-3 text-center p-10'>
          <Typography variant="h5" className="text-indigo-900">
            Tiene productos asignados en el traspaleo
          </Typography>
          <Typography variant="h4" className="text-pink-700">
            ¡Si cambia de Almacén o Sub-Almacén perdera sus cambios!
          </Typography>
        </DialogBody>

        {/* Footer del dialogo */}
        <DialogFooter className='flex flex-col gap-4 md:gap-2 items-end justify-end'>

          <Button onClick={handleOpen2} variant="outlined"
            className='text-pink-700 border-pink-700' color='transparent'
          >

            <span>
              Cancelar
            </span>

          </Button>

          <Button onClick={handleAceptChange} variant="text"
            color="indigo" className='text-indigo-900'
          >
            <span>
              Cambiar de Almacén
            </span>

          </Button>

        </DialogFooter>
      </Dialog>

      {/* Dialogo Confirmación */}
      <Dialog open={openConfirm} handler={handleOpenConfirm} size="xxl" className="h-[80vh] overflow-y-scroll">

        {/* Encabezado del dialogo */}
        <DialogHeader className='text-md'>
          {languaje.value === 'En' ? 'Confirm Transfer' : 'Confirmar Traspaleo'}
        </DialogHeader>

        {/* Cuerpo del dialogo */}
        <DialogBody divider className='flex flex-col items-center gap-3 text-center'>

          <div className='w-2/3 overflow-scroll my-5 py-4 max-h-[50vh]'>

            {/* titulo confirmación de cajas */}
            <Typography variant="paragraph" className="text-indigo-700 text-left">
              {languaje.value === 'En' ? 'Boxes confirmation' : 'Confirmación cajas'}
            </Typography>

            {/* Tabla de confirmación cajas */}
            <table className="w-full min-w-[500px] table-fixed text-left">

              {/* Encabezado de tabla */}
              <thead>

                {/* Fila del encabezado */}
                <tr>

                  {/* Seitera el array con los titulos */}
                  {[
                    languaje.value === "En" ? "Box" : "Caja",
                    languaje.value === "En" ? "Weight" : "Peso",
                    languaje.value === "En" ? "Products" : "Productos"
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

                {
                  traspaleo.boxes

                  &&

                  traspaleo.boxes.map(({ id, User, height, Boxammounts }, key) => {

                    const className = `py-3 px-5 ${key === traspaleo.boxes.length - 1
                        ? ""
                        : "border-b border-blue-gray-50"
                      }`;

                    return (

                      // fila de caja
                      <tr key={key}>

                        {/* Campo Id y nombre */}
                        <td className={className}>

                          <div className="flex flex-col items-start justify-center">

                            <Typography variant="small"
                              className="font-semibold text-indigo-900"
                            >
                              BOX{id}
                            </Typography>

                            <Typography className="text-xs font-normal capitalize
                            text-indigo-500">
                              {User.firstName}
                            </Typography>

                          </div>
                        </td>

                        {/* Campo peso */}
                        <td className={className}>
                          <Typography className=" text-indigo-900 font-medium uppercase">
                            {height} Kg
                          </Typography>
                        </td>

                        {/* Campo de productos */}
                        <td className={className}>
                          {
                            Boxammounts.map(({ Product }, key) => (
                              <Typography key={key} className=" text-indigo-900 text-xs">
                                {Product.name.replaceAll('@', ' ')}
                              </Typography>
                            ))
                          }
                        </td>

                      </tr>
                    );
                  })}
              </tbody>
            </table>

            {/* titulo confirmación de cajas */}
            <Typography variant="paragraph" className="text-indigo-700 text-left mt-10">
              {languaje.value === 'En' ? 'Pallets confirmation' : 'Confirmación tarimas'}
            </Typography>

            {/* Tabla tarimas */}
            <table className="w-full min-w-[500px] table-fixed text-left">

              {/* Cabezera de tabla */}
              <thead>

                {/* Fila de la cabecera */}
                <tr>

                  {/* Se itrean los titulos */}
                  {[
                    languaje.value === "En" ? "Pallet" : "Tarima",
                    languaje.value === "En" ? "Weight" : "Peso",
                    languaje.value === "En" ? "Boxes" : "Cajas"].map((el, key) => (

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
                {
                  traspaleo.tarimas

                  &&

                  traspaleo.tarimas.map(({ id, User, weight, Boxammounts }, key) => {

                    const className = `py-3 px-5 ${key === traspaleo.boxes.length - 1
                        ? ""
                        : "border-b border-blue-gray-50"
                      }`;

                    // Return del array
                    return (

                      // Se declara la fila de la tarima
                      <tr key={key}>

                        {/* Campo id y nombre */}
                        <td className={className}>

                          <div className="flex flex-col items-start justify-center">


                            <Typography variant="small" color="blue-gray"
                              className="font-semibold text-indigo-900"
                            >
                              TAR{id}
                            </Typography>

                            <Typography className="text-xs font-normal capitalize 
                              text-indigo-500"
                            >
                              {User.firstName ? User.firstName : ''}
                            </Typography>

                          </div>
                        </td>

                        {/* Campo peso */}
                        <td className={className}>

                          <Typography className=" text-indigo-900 uppercase">
                            {weight} Kg
                          </Typography>

                        </td>

                        {/* Campo cantidad de cajas */}
                        <td className={className}>

                          <Typography className=" text-indigo-900 text-xs">
                            {Boxammounts}
                          </Typography>

                        </td>

                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>

          {/* Titulo del dialogo */}
          <div className='w-full flex justify-end p-10'>
            <Typography variant="paragraph" className="text-pink-700 w-full lg:w-2/3 uppercase text-center lg:text-right">
              {
                languaje.value === 'En'

                  ?

                  `
                This is a movement that cannot be edited or deleted, confirm the operation to continue!`

                  :

                  `!Este es un movimiento que no se puede editar ni eliminar, confirme la operación para continuar!`
              }
            </Typography>
          </div>


        </DialogBody>

        {/* Footer del dialogo */}
        <DialogFooter className='flex flex-col gap-4 md:gap-2 items-end justify-end'>

          <Button onClick={handleOpenConfirm} variant="outlined"
            className='text-pink-700 border-pink-700' color='transparent'
          >

            <span>
              {languaje.value === 'En' ? 'Check Shoveling' : 'Revisar Traspaleo'}
            </span>

          </Button>

          <Button onClick={handleCreateTraspaleo} variant="text"
            color="indigo" className='text-indigo-900'
          >
            <span>
              {languaje.value === 'En' ? 'Confirm Shoveling' : 'Confirmar Traspaleo'}
            </span>

          </Button>

        </DialogFooter>
      </Dialog>

      {/* Contenedor del card */}
      <div className="flex justify-center items-center w-full">

        <Card className="gray-50 px-5 py-5 w-full" shadow={true}>

          {/* Titulo del card */}
          <Typography variant="h4" className="text-pink-700">
            Art•Mex Imports Corp
          </Typography>

          {/* Titulo del formulario */}
          <Typography color="gray" className="mt-1 text-indigo-900 font-bold text-lg">
            {/* Nuevo Traspaleo { props.export ? "Exportación" : "Nacional"} */}
            {languaje.value === 'En' ? 'New External Shoveling' : 'Nuevo Traspaleo Externo'}
          </Typography>

          {/* Contenedor formulario */}
          <div className="my-2 border-y-gray-300 border-y py-3">

            {/* Formulario del traspaleo */}
            <form className=" mb-2 w-full ">

              {/* Contenedor contenido formulario */}
              <div className="mb-4 w-full flex flex-col gap-6">

                {/* Campo de úbicación */}
                <fieldset>

                  {/* Titulo del campo */}
                  <legend className="text-indigo-900 w-full mb-4">
                    {languaje.value === 'En' ? 'Location' : 'Ubicación'}
                  </legend>

                  {/* Contenedor campos de ubicación */}
                  <div className="flex flex-col items-center lg:flex-row justify-center 
                    gap-2 md:justify-start md:items-baseline lg:gap-10"
                  >

                    {/* Contenedor campos izquierdos */}
                    <div className="flex w-full md:w-2/5 mb-5 justify-betwen flex-col items-center gap-4">

                      {/* Selector del almacen   */}
                      <Select label={languaje.value === 'En' ? 'Origin Store' : 'Almacén de Origen'}
                        onChange={e => handleOption(e, 'almacenId')} disabled={traspaleo.boxesAmmount || traspaleo.tarimasAmmount}
                        value={traspaleo.almacenId}
                      >
                        {/* Se iteran los almacenes */}
                        {stores.map(({ id, name }, key) => {

                          const idString = id.toString()
                          return (
                            <Option key={key} value={idString}>{name}</Option>
                          )
                        })}
                      </Select>

                      {/* Selector del almacen   */}
                      <Select label={languaje.value === 'En' ? 'Target Store' : 'Almacén Destino'}
                        onChange={e => handleOption(e, 'depositStoreId')}
                        value={traspaleo.depositStoreId} disabled={traspaleo.boxesAmmount || traspaleo.tarimasAmmount}
                      >
                        {/* Se iteran los almacenes */}
                        {stores.map(({ id, name }, key) => {

                          const idString = id.toString()
                          return (
                            <Option key={key} value={idString}>{name}</Option>
                          )
                        })}
                      </Select>
                      {
                        traspaleo.almacenId === traspaleo.depositStoreId && traspaleo.almacenId !== undefined
                          ? (
                            <Typography variant="paragraph" className="text-sm" color="red">
                              {
                                languaje.value === 'En'

                                  ?

                                  'The source Warehouse must be different from the destination Warehouse'

                                  :

                                  'El Almacén de origen debe ser distinto al de destino'
                              }

                            </Typography>
                          ) : ('')
                      }
                    </div>

                    {/* Contenedor campos Derechos */}
                    <div className="flex w-full md:w-2/5 mb-5 justify-betwen flex-col items-center gap-4">

                      {/* Selección de Chofer*/}
                      <Select label={languaje.value === 'En' ? 'Driver' : 'Chofer'}
                        onChange={(e) => handleOption(e, 'choferId')}
                        disabled={traspaleo.boxesAmmount || traspaleo.tarimasAmmount}
                      >
                        {/* Si no hay un choferes  */}
                        {
                          choferes.length === 0
                            ? (

                              <Option disabled>
                                {
                                  languaje.value === 'En'

                                    ?

                                    'No drivers available'

                                    :

                                    'No hay choferes Disponibles'
                                }

                              </Option>

                            )/* Si hay un almacén elegido se iteran sus subalmacenes */
                            : choferes.map(({ id, firstName, lastName }, key) => {

                              const idString = id.toString()

                              return (
                                <Option key={key} value={idString}>{firstName + " " + lastName}</Option>
                              )
                            })
                        }
                      </Select>

                      <div className="text-indigo-900 w-full
                        flex justify-end items-center gap-2 hover:text-pink-700
                        transition-all duration-300 hover:cursor-pointer"
                        onClick={handlerOpenChofer}>
                        <Typography variant="paragraph" >
                          {
                            languaje.value === 'En'

                              ?

                              "You can't find the Driver in the list"

                              :

                              'No encuentras el Chofer en la lista'
                          }

                        </Typography>

                        <FaQuestionCircle />
                      </div>

                      {/* Selección de Trailer */}
                      <Select label="Trailer"
                        onChange={(e) => handleOption(e, 'trailerId')}
                        disabled={traspaleo.boxesAmmount || traspaleo.tarimasAmmount}
                      >
                        {/* Si no hay un choferes  */}
                        {
                          trailers.length === 0
                            ? (

                              <Option disabled>

                                {
                                  languaje.value === 'En'

                                    ?

                                    'No Trailers Available'

                                    :

                                    'No hay trailers Disponibles'
                                }

                              </Option>

                            )/* Si hay un almacén elegido se iteran sus subalmacenes */
                            : trailers.map(({ id, placaCode }, key) => {

                              const idString = id.toString();

                              return (
                                <Option key={key} value={idString}>{placaCode}</Option>
                              )
                            })
                        }
                      </Select>

                      <div className="text-indigo-900 w-full
                        flex justify-end items-center gap-2 hover:text-pink-700
                        transition-all duration-300 hover:cursor-pointer"
                        onClick={handlerOpenTrailer}>
                        <Typography variant="paragraph" >

                          {
                            languaje.value === 'En'

                              ?

                              "You can't find the Trailer in the list"

                              :

                              'No encuentras el Trailer en la lista'
                          }

                        </Typography>

                        <FaQuestionCircle />
                      </div>

                    </div>
                  </div>
                </fieldset>

                {/* Campo de observaciones */}
                <fieldset>
                  {/* Titulo de observaciones */}
                  <legend className="text-indigo-900 w-full mb-4">
                    {languaje.value === 'En' ? 'Observations' : 'Observaciones'}
                  </legend>

                  {/* Contenedor de campos */}
                  <div className="flex flex-col items-center lg:flex-row 
                    justify-center gap-2 md:justify-start md:items-baseline lg:gap-10"
                  >

                    {/* Contenedor campos izquierdos */}
                    <div className="flex w-full md:w-2/5 mb-5 justify-betwen flex-col items-center">
                      {/* Input de observaciones */}
                      <Input label={languaje.value === 'En' ? 'Write down your observations' : 'Anote sus observaciones'} onChange={e => handlerInputText(e)}
                        name="observations" size="lg" value={traspaleo.observations}
                        success={traspaleo.observations !== "" && observaciones}
                        error={!observaciones}
                      />

                      {
                        observaciones
                          ? ('')
                          : (
                            <Typography variant="paragraph" color="red" className="text-sm">
                              {
                                languaje.value === 'En'

                                  ?

                                  'The comment can have uppercase and lowercase letters, number and a maximum of 200 characters'

                                  :

                                  'La observación puede tener letraas mayúsculas y minusculas, número y un máximo de 200 caracteres'
                              }
                            </Typography>
                          )
                      }
                    </div>
                  </div>
                </fieldset>

                {/* Campo de cajas y tarimas */}
                <fieldset>

                  {/* titulo del campo */}
                  <legend className="text-indigo-900 w-full mb-4">
                    {
                      languaje.value === 'En'

                        ?

                        'Boxes and Pallets'

                        :

                        'Cajas y Tarimas'
                    }

                  </legend>

                  {/* Contenedor inputs */}
                  <div className="flex flex-col-reverse items-center md:flex-row 
                    justify-center gap-2 md:justify-start md:items-baseline lg:gap-10">

                    {/* contenedor inputs izquierdos */}
                    <div className="flex w-full md:w-2/5 mb-5 justify-betwen items-center gap-4">

                      {/* input de etiqueta */}
                      <Input label="Escanne Caja o Tarima"
                        value={inputToFind} size="lg"
                        onChange={e => handleFind(e)}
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
                          {traspaleo.totalWeight}
                        </span>
                        Kg
                      </Typography>

                      {/* Numero de cajas */}
                      <Typography>
                        <span className='pl-2 font-medium text-3xl'>
                          {traspaleo.boxesAmmount}
                        </span>
                        {languaje.value === 'En' ? 'Boxes' : 'Cajas'}
                      </Typography>
                      {/* Numero de tarimas */}
                      <Typography>
                        <span className='pl-2 font-medium text-3xl'>
                          {traspaleo.tarimasAmmount}
                        </span>
                        {languaje.value === 'En' ? 'Pallets' : 'Tarimas'}
                      </Typography>
                    </div>
                  </div>
                </fieldset>
              </div>
            </form>
          </div>




          <div className="max-h-[30vh] overflow-x-scroll">
            <BoxesTarimaTable boxes={boxesReverse} handleDeleteBox={handleDeleteBox} />
          </div>

          <div className="max-h-[30vh] overflow-x-scroll">
            {/* Tabla tarimas */}
            <table className="w-full min-w-[640px] table-fixed">

              {/* Cabezera de tabla */}
              <thead>

                {/* Fila de la cabecera */}
                <tr>

                  {/* Se itrean los titulos */}
                  {[
                    "",
                    languaje.value === "En" ? "Pallet" : "Tarima",
                    languaje.value === "En" ? "Weight" : "Peso",
                    languaje.value === "En" ? "Boxes" : "Cajas",
                    ""].map((el, key) => (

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
                {traspaleo.tarimas
                  &&
                  traspaleo.tarimas.map(({ id, User, weight, Boxammounts }, key) => {

                    const className = `py-3 px-5 ${key === traspaleo.boxes.length - 1
                        ? ""
                        : "border-b border-blue-gray-50"
                      }`;

                    // Return del array
                    return (

                      // Se declara la fila de la tarima
                      <tr key={id} className={` ${!key ? "bg-green-600/10" : ""}`}>

                        <td className={`${className} `}>

                          <FaCheckCircle className="text-green-500/90 text-lg" />
                        </td>

                        {/* Campo id y nombre */}
                        <td className={className}>

                          <div className="flex flex-col items-start justify-center">


                            <Typography variant="small" color="blue-gray"
                              className="font-semibold text-indigo-900"
                            >
                              TAR{id}
                            </Typography>

                            <Typography className="text-xs font-normal capitalize 
                              text-indigo-500"
                            >
                              {User.firstName ? User.firstName : ''}
                            </Typography>

                          </div>
                        </td>

                        {/* Campo peso */}
                        <td className={className}>

                          <Typography className=" text-indigo-900 uppercase">
                            {weight} Kg
                          </Typography>

                        </td>

                        {/* Campo cantidad de cajas */}
                        <td className={className}>

                          <Typography className=" text-indigo-900 text-xs">
                            {Boxammounts}
                          </Typography>

                        </td>

                        {/* Botón eliminar tarima */}
                        <td className={`hover:cursor-pointer ${className}`}>

                          <Chip color="red" value="Eliminar"
                            onClick={e => handleDeleteTarima(key)}
                          />

                        </td>

                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>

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
                  transition-all duration-300" disabled={enviado}
                    onClick={e => validacion(e)}
                  >
                    {languaje.value === "En" ? "Transfer" : "Transferir"}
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