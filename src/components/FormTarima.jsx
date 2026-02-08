//Importaciones de los hooks
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

//Importaciones de los componentes
import BoxesTarimaTable from './BoxesTarimaTable';

//Importaciones de las actioncreates
import { findScanTar, setScanTar } from '@/redux/actions/printer/printersActions';
import { actionTypes } from '@/redux/constants/action-types';
import { findBoxes } from '../redux/actions/boxes/boxesActions';
import { getAllStores } from '../redux/actions/stores/storesActions';
import { createTarima } from '../redux/actions/tarimas/tarimasActions';

import {
  fillOption,
  handlerEnter,
  handlerReplace,
  testFloat,
  testNumber,
  testTarimaObservation
} from '@/helpers/helpersForm';
import { FaArrowRight, FaExclamation, FaPallet, FaQrcode, FaTrashAlt } from 'react-icons/fa';
// Importaciones de material-taildwind
import {
  Button,
  Card,
  CardBody,
  CardFooter,
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
  Input,
  Spinner,
  Textarea,
  Typography
} from "@material-tailwind/react";

import 'react-day-picker/dist/style.css';

import Select from 'react-select';

import {
  LeadingActions,
  SwipeableList,
  SwipeableListItem,
  SwipeAction,
  TrailingActions
} from 'react-swipeable-list';

import { formTarimaInitialState, tarimaBoxtoFindInitialState, tarimaValidateInitialState } from '@/data/formInitialStates';
import styles from '@/helpers/styles';
import "react-swipeable-list/dist/styles.css";

export default function FormTarima() {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const login = useSelector(state => state.login);
  const stores = useSelector(state => state.allStores);
  const pendingTarima = useSelector(state => state.pendingScanTar);
  const languaje = useSelector(state => state.languaje);
  const selectStyle = useSelector(state => state.selectStyle);
  const loading = useSelector(state => state.loading);

  const [selectedStore, setSelectedStore] = useState('');
  const [optionsStores, setOptionStores] = useState([]);

  const [selectedSubStore, setSelectedSubStore] = useState('');
  const [optionsSubStores, setOptionSubStores] = useState([]);
  const [tarima, setTarima] = useState(formTarimaInitialState);
  const [validated, setValidated] = useState(tarimaValidateInitialState);
  const [ready, setReady] = useState(false);
  const [boxToFind, setBoxToFind] = useState(tarimaBoxtoFindInitialState)
  const [boxReverse, setBoxReverse] = useState([]);

  const [domReady, setDomReady] = useState(false);

  useEffect(() => {
    setDomReady(true)
    return () => setDomReady(false)
  }, [])

  useEffect(() => {
    if (!domReady) return
    dispatch(getAllStores());
    dispatch(findScanTar());

    const storedTarima = localStorage.getItem("tarima");
    if (!storedTarima) return
    const parsedTarima = JSON.parse(storedTarima);
    console.log(parsedTarima)
    setTarima(parsedTarima);
  }, [domReady])

  useEffect(() => {
    if (!stores) return;
    const optionsConfig = {
      content: stores,
      target: optionsStores,
      fn: setOptionStores,
      value: "id",
      label: "name",
      labelId: "id"
    }
    fillOption(optionsConfig)
  }, [stores])


  useEffect(() => {
    if (typeof pendingTarima === "object")
      setOpen2(true)

  }, [pendingTarima])

  useEffect(() => {

    if (selectedStore?.value) {
      const newConfig = handlerReplace(tarima, "storeId", selectedStore.value);
      setTarima(newConfig);
    }

    let index = -1;

    stores.map(({ id }, key) => {
      if (id === selectedStore.value) {
        index = key;
        return;
      }
    })

    if (index > -1) {
      let options = [];
      stores[index].Substores.forEach(({ id, name }) => {
        options.push({
          value: id,
          label: `#${id} ${name}`
        })
      })

      setOptionSubStores(options)

    }

    setSelectedSubStore('')

  }, [selectedStore])

  useEffect(() => {
    const newConfig = handlerReplace(tarima, "substoreId", selectedSubStore.value);
    setTarima(newConfig);
  }, [selectedSubStore])

  useEffect(() => {
    if (!boxToFind?.boxId) return;
    dispatch(findBoxes(boxToFind));
  }, [boxToFind])

  useEffect(() => {
    if (tarima.boxes.length > 0) {
      localStorage.setItem("tarima", JSON.stringify(tarima));
      totalPeso();
    }

    let newConfig = { ...validated };

    if (tarima.height !== "")
      newConfig.height = testFloat(tarima.height)
    else
      newConfig.height = false

    if (tarima.substoreId !== "")
      newConfig.substoreId = testNumber(tarima.substoreId)
    else
      newConfig.substoreId = false

    if (tarima.detailTarima !== "")
      newConfig.detailTarima = testTarimaObservation(tarima.detailTarima)
    else
      newConfig.detailTarima = true

    if (tarima.large !== "")
      newConfig.large = testNumber(tarima.large)
    else
      newConfig.large = false

    if (tarima.wide !== "")
      newConfig.wide = testNumber(tarima.wide)
    else
      newConfig.wide = false

    setValidated(newConfig);

    if (tarima.boxes.length > 0)
      setBoxReverse([...tarima.boxes].reverse())

  }, [tarima])

  useEffect(() => {
    const caracteristicasReady = !Object.values(validated).includes(false);

    if (tarima.boxes)
      setReady(caracteristicasReady);
    else setReady(false)

  }, [validated])

  const [alerta, setAlerta] = useState(<div></div>);
  const [enviado, setEnviado] = useState(false);

  const status = useSelector(state => state.status);
  const cajas = useSelector(state => state.filterBoxes);


  const totalPeso = () => {

    let rSuma = 22;

    if (tarima.boxes) {
      tarima.boxes.forEach(element => {
        if (element.height) rSuma += element.height
      })
    }

    if (rSuma.toFixed(3) !== tarima.weight) {
      let newConfig = {
        ...tarima,
        ['weight']: rSuma.toFixed(3),
      };

      setTarima(newConfig);
    }
  }

  let handlerInputText = e => {
    let formConstruct = {
      ...tarima,
      [e.target.name]: e.target.value
    }

    setTarima(formConstruct)
  }

  const validacion = e => {
    e.preventDefault();
    if (Object.values(tarima).includes(null)) {
      setAlerta(
        <Typography variant="paragraph" color="red">
          Todos los campos son obligatorios
        </Typography>
      );
    } else {
      let contador = 0;
      tarima.boxes.forEach(element => {
        if (Object.values(element).includes("") || Object.values(element).includes(null))
          contador++;
      })

      if (contador === 0) {
        setAlerta(<div></div>);
        dispatch(createTarima({ ...tarima, date: new Date(), userId: login.id }));
        setEnviado(true);
      } else setAlerta(
        <Typography variant="paragraph" color="red">
          Todos los campos son obligatorios
        </Typography>
      );

    }
  };

  useEffect(() => {
    setTimeout(() => {
      if (status >= 200 && status <= 299) {

        setAlerta(
          <Typography variant="paragraph" color="green">
            La tarima se ha creado exitosamente.
          </Typography>
        );
      } else if (status) {
        setAlerta(
          <Typography variant="paragraph" color="red">
            Ha ocurrido un error al consulatar la tarima.
          </Typography>
        );
      }
    }, 100);

  }, [status]);

  useEffect(() => {
    setTimeout(() => {
      if (enviado && status >= 200 && status <= 299) {

        setAlerta(
          <Typography variant="paragraph" color="green">
            La tarima se ha creado exitosamente.
          </Typography>
        );
        dispatch(findScanTar())
      } else if (enviado && status) {
        setAlerta(
          <Typography variant="paragraph" color="red">
            Ha ocurrido un error al crear la tarima.
          </Typography>
        );
        if (enviado) setEnviado(false)
      }
    }, 100);

  }, [enviado, status]);



  const handleEnter = (e => {
    if (e.keyCode === 13) {
      if (inputToFind !== '')
        handleFilterLabels();
    }
  })

  useEffect(() => {


    if (boxToFind.boxId !== '' && boxToFind.boxId !== null) {
      if (cajas.length === 0) {
        setAlertMsg('Caja no encontrada')
        handleOpen()
      } else {

        if (cajas[0].TarimaId) {
          setAlertMsg(`BOX${cajas[0].id} se encuentra en la tarima No.${cajas[0].TarimaId}`);
          handleOpen();
          return;
        }

        if (cajas[0].Substore === null) {
          setAlertMsg(`BOX${cajas[0].id} se encuentra en Tránsito`);
          handleOpen();

        } else {
          setAlertMsg('')
          handleAddBox();
        }

      }
    }

  }, [cajas])

  const handleAddBox = (() => {

    if (!tarima?.boxes?.find(box => box.id === cajas[0].id)) {
      // Creamos una copia del array original y agregamos un nuevo elemento
      const nuevoArray = [...tarima.boxes, {
        "id": cajas[0].id,
        "User": cajas[0].User,
        "height": cajas[0].height,
        "Boxammounts": cajas[0].Boxammounts
      }];

      // Creamos una nueva copia del objeto de estado y actualizamos el array dentro de él
      const nuevoObjeto = { ...tarima, boxes: nuevoArray };

      // Actualizamos el estado con el nuevo objeto que contiene el nuevo array
      setTarima(nuevoObjeto);

      setBoxToFind({
        "boxId": null
      })

    } else {
      setAlertMsg(`Caja BOX${cajas[0].id} ya agregada a este lote`)
      handleOpen()
    }

  })
  //Manejador de filtrado de acrónimos
  const handleFilterLabelsValidated = () => {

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
            setAlertMsg(`La etiqueta pertenece a una Caja`)
            return;
          case 'TAR':
            setAlertMsg(``)
            digitsRegex = new RegExp(`\\b${acronimo}(\\d+)\\b`, 'i');
            digitsMatch = inputToFind.match(digitsRegex);
            if (parseInt(digitsMatch[1]) === pendingTarima.id) {
              dispatch(setScanTar({ "id": digitsMatch[1] }));
              setTimeout(() => {
                dispatch({
                  type: actionTypes.FIND_SCAN_TAR,
                  payload: ""

                },
                );
                setTarima({
                  "weight": "",
                  "height": "",
                  "wide": "",
                  "large": "",
                  "substoreId": "",
                  "userId": login.id,
                  "detailTarima": "",
                  "printerId": 1,
                  "boxes": []
                })
                navigate('/admin/tarimas');
                localStorage.removeItem("tarima");

              }, 10);
            } else {
              setAlertMsg("La caja escaneada no coincide")

            }
            return;
          case 'EMB':
            setAlertMsg(`La etiqueta pertenece a un Embarque`)
            return;
          case 'STO':
            setAlertMsg(`La etiqueta pertenece a un Almacén`)
            return;
          case 'SST':
            setAlertMsg(`La etiqueta pertenece a un Embarque`)
            return;
        }
      }

    })

    if (count === 0) {
      setAlertMsg(`Etiqueta o código incorrecto`)
    }

    setInputToFind('')

  }
  function handleDeleteBox(key) {

    // Creamos una nueva copia del array que excluya el elemento con la key dada
    const nuevoArray = tarima.boxes;

    nuevoArray.splice(nuevoArray.length - 1 - key, 1)

    // Creamos una nueva copia del objeto de estado y actualizamos el array dentro de él
    const nuevoObjeto = { ...tarima, boxes: nuevoArray };

    // Actualizamos el estado con el nuevo objeto que contiene el nuevo array
    setTarima(nuevoObjeto);


  }
  const [open, setOpen] = useState(false);
  const [alertMsg, setAlertMsg] = useState('');
  const handleOpen = () => setOpen(!open);
  const [inputToFind, setInputToFind] = useState('')
  const acronimos = useSelector(state => state.acronimos);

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
            setAlertMsg(`No puedes Agregar una Tarima a otra Tarima`)
            handleOpen()
            return;
          case 'EMB':
            setAlertMsg(`No puedes Agregar un Embarque a una Tarima`)
            handleOpen()
            return;
          case 'STO':
            setAlertMsg(`No puedes Agregar un Almacen a una Tarima`)
            handleOpen()
            return;
          case 'SST':
            setAlertMsg(`No puedes Agregar un SubAlmacen a una Tarima`)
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
  const [open2, setOpen2] = useState(false);

  const [deleting, setDeleting] = useState(false);

  const leadingActions = () => (
    <LeadingActions>
      <SwipeAction onClick={() => {

        setTarima(formTarimaInitialState)

        setSelectedStore('');

        setSelectedSubStore('');

        setDeleting(false)
      }}
      >
        <div className="bg-red-500 flex items-center gap-2" >

          <Typography
            color="white"

            className="w-full flex justify-center gap-2 items-baseline">

            <FaTrashAlt />
            {languaje.value === 'En' ? 'Delete' : 'Eliminar'}
          </Typography>

        </div>
      </SwipeAction>
    </LeadingActions>
  )

  const trailingActions = () => (
    <TrailingActions>
      <SwipeAction onClick={() => setDeleting(false)}>
        <div className="bg-green-500 flex items-center gap-2" >

          <Typography
            color="white"
            className="w-full flex justify-center gap-2 items-baseline"
          >

            <FaPallet />
            {languaje.value === 'En' ? 'Continue' : 'Continuar'}
          </Typography>

        </div>
      </SwipeAction>
    </TrailingActions>
  )

  return (
    <div className="w-full">

      {
        deleting
        && (
          <SwipeableList className=" mt-10 lg:w-1/2">
            <SwipeableListItem
              leadingActions={leadingActions()}
              trailingActions={trailingActions()}
              className="w-full h-16 bg-indigo-900/10"
            >
              <Typography color="red" variant="h6" className="w-full flex justify-center gap-2 items-center text-center mx-5">

                <FaArrowRight />
                {
                  languaje.value === 'En'
                    ? 'This pallet will be deleted with out saving any change'
                    : 'Esta tarima se eliminará sin guardar cambios'
                }
              </Typography>

            </SwipeableListItem>
          </SwipeableList>
        )
      }

      <div className="flex justify-center items-center w-full">

        <Card className={styles.formCard} shadow={true}>
          <Typography variant="h4" className="text-pink-700">
            Art•Mex Imports Corp
          </Typography>

          <Typography color="gray" className="mt-1 text-indigo-900 font-bold text-lg">
            {languaje.value === "En" ? "New Pallet" : 'Nueva Tarima'}
          </Typography>
          <div className="w-full flex justify-end">
            <Button variant="text" onClick={() => setDeleting(true)}>
              <Typography className="text-gray-500" variant="h6">
                <FaTrashAlt />
              </Typography>
            </Button>
          </div>

          <CardBody className={styles.formCardBody}>


            <form className={styles.form}>


              <fieldset>
                <legend className={styles.formLegend}>
                  {languaje.value === "En" ? "Characteristics" : 'Caracteristicas'}
                </legend>

                <div className={styles.formFieldSet}>

                  <div className={styles.formInput}>
                    <Input size="lg" label={languaje.value === 'En' ? 'Long' : 'Largo'}
                      name="large" success={validated.large} error={!validated.large}
                      value={tarima.large} onChange={e => handlerInputText(e)}
                    />
                    {
                      !validated?.large
                      && (
                        <Typography color="red" variant="small">

                          {
                            languaje.value === 'En'
                              ? 'The length is required and must be a integer number'
                              : 'El largo es obligatorio y debe ser un número entero'
                          }

                        </Typography>
                      )
                    }
                  </div>



                  <div className={styles.formInput}>
                    <Input size="lg" label={languaje.value === 'En' ? 'Width' : 'Ancho'}
                      name="wide" success={validated.wide} error={!validated.wide}
                      value={tarima.wide} onChange={e => handlerInputText(e)}
                    />
                    {
                      !validated.wide

                      && (
                        <Typography color="red" variant="small">
                          {languaje.value === 'En' ? 'Width is required and must be a integer number' : 'El ancho es obligatorio y debe ser un número entero'}
                        </Typography>
                      )

                    }
                  </div>


                  <div className={styles.formInput}>
                    <Input size="lg" label={languaje.value === "En" ? "Height" : 'Alto'}
                      name="height" success={validated.height} error={!validated.height}
                      value={tarima.height} onChange={e => handlerInputText(e)}
                    />
                    {
                      !validated.height
                      && (
                        <Typography color="red" variant="small">
                          {languaje.value === 'En' ? 'Height is required and must be a decimal number' : 'La altura es obligatoria y debe ser un número decimal'}
                        </Typography>
                      )
                    }
                  </div>


                  <div className="flex w-full sm:w-1/2 lg:w-2/5 mb-5 justify-betwen flex-col items-center gap-4">
                    <div className="flex justify-between items-center w-full">
                      <Typography>
                        {languaje.value === 'En' ? 'Weight:' : 'Peso:'} {tarima.weight} KG
                      </Typography>
                    </div>
                  </div>
                </div>

              </fieldset>

              <fieldset>
                <legend className={styles.formLegend}>
                  {languaje.value === 'En' ? 'Location' : 'Ubicación'}
                </legend>

                <div className={styles.formFieldSet}>
                  <div className="flex w-full sm:w-1/2 lg:w-2/5 mb-5 justify-betwen flex-col items-center gap-4 ">
                    <Select className={selectStyle} options={optionsStores} onChange={e => setSelectedStore(e)} value={selectedStore}
                      placeholder={languaje.value === "En" ? "Store" : "Almacén"} styles={{
                        control: (provided) => ({
                          ...provided,
                          borderColor: validated.substoreId ? '#009688' : selectedStore === "" && 'red',
                        }),
                      }}
                      noOptionsMessage={() => languaje.value === "En" ? "No options available" : "No hay opciones disponibles"}
                    />

                  </div>

                  <div className={styles.formInput}>
                    <Select className={selectStyle} options={optionsSubStores} onChange={e => setSelectedSubStore(e)} value={selectedSubStore}
                      placeholder={languaje.value === "En" ? "Sub-Store" : "Sub-Almacén"} styles={{
                        control: (provided) => ({
                          ...provided,
                          borderColor: validated.substoreId ? '#009688' : selectedStore === "" && 'red',
                        }),
                      }}
                      noOptionsMessage={() => languaje.value === "En" ? "No options available" : "No hay opciones disponibles"}
                    />
                    {
                      !validated?.substoreId
                      && (
                        <Typography color="red" variant="small">
                          {
                            languaje.value === 'En'
                              ? 'Sub-Storage is mandatory'
                              : 'El Sub-Almacén es obligatorio'
                          }
                        </Typography>
                      )
                    }
                  </div>
                </div>
              </fieldset>
              <fieldset>
                <legend className={styles.formLegend}>
                  {languaje.value === 'En' ? 'Details' : 'Detalles'}
                </legend>

                <div className={styles.formFieldSet}>

                  <div className={styles.formInput}>
                    <Textarea label={languaje.value === 'En' ? 'Comments' : 'Comentarios'} size="lg"
                      name="detailTarima" success={validated.detailTarima && tarima.detailTarima !== ""} error={!validated.detailTarima}
                      value={tarima.detailTarima} onChange={e => handlerInputText(e)}
                    />
                    {
                      !validated?.detailTarima
                      && (
                        <Typography color="red" variant="small">
                          {
                            languaje.value === 'En'
                              ? 'The remark can have uppercase letters, lowercase letters and numbers'
                              : 'La observación puede tener Letras mayúsculas, minúculas y números'
                          }

                        </Typography>
                      )
                    }
                  </div>

                </div>
              </fieldset>
              <fieldset>

                <legend className={styles.formLegend}>
                  {languaje.value === 'En' ? 'Boxes:' : 'Cajas:'}
                </legend>

                <div className={styles.formFieldSet}>
                  <div className={styles.formInput}>
                    <Input size="lg" label={languaje.value === 'En' ? 'Scann Box' : 'Escaneé Caja'}
                      onChange={e => setInputToFind(e.target.value)}
                      onKeyDown={e => handleEnter(e)} value={inputToFind}
                    />
                  </div>
                  <div className={styles.formInput}>
                    <Typography className="text-indigo-900" variant="h5">
                      {languaje.value === 'En' ? 'Number of  Boxes:' : 'Número de Cajas:'} {boxReverse.length}
                    </Typography>
                  </div>
                </div>
              </fieldset>

            </form>
          </CardBody>

          <BoxesTarimaTable boxes={boxReverse} handleDeleteBox={handleDeleteBox} tarima={tarima} />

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
                    {languaje.value === "En" ? "Create Pallet" : "Crear Tarima"}
                  </Button>

                  : <Spinner color="indigo" className="" />
              }

            </div>


          </CardFooter>


        </Card>
      </div>
      {/* Dialogo */}
      <Dialog open={open} size="lg">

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
              ¡Entendido!
            </span>

          </Button>

        </DialogFooter>
      </Dialog>

      <Dialog open={open2} size="xl">
        <DialogHeader>Escaneé etiqueta de TAR{pendingTarima.id}</DialogHeader>
        <DialogBody divider className='flex flex-col items-center p-4 gap-10'>

          <FaQrcode className="text-4xl" />

          <Input label="Escaneé etiqueta" value={inputToFind}
            onChange={e => setInputToFind(e.target.value)}
            onKeyDown={e => handlerEnter(e, handleFilterLabelsValidated)}
          />

          {
            alertMsg !== ""
            && (
              <Typography variant="h4" color="red" className="flex items-center gap-2">
                {alertMsg}
                <FaExclamation />
              </Typography>
            )
          }
        </DialogBody>
        <DialogFooter>
          <Typography variant="h6" color="red" className="flex items-center gap-2">
            No se puede crear una nueva tarima hasta validar la etiqueta
          </Typography>
        </DialogFooter>
      </Dialog>
    </div>
  );
}