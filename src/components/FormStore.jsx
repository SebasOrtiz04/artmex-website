import { useEffect, useState } from 'react';
import { FaTimes } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Loader from '../components/Loader';
import { getAllCountries } from '../redux/actions/countries/countriesActions';
import { createStore } from '../redux/actions/stores/storesActions';
import AddButton from './AddButton';

// Importaciones de material-taildwind
import {
  Button,
  Card,
  CardFooter,
  Input,
  Option,
  Select,
  Spinner,
  Textarea,
  Typography
} from "@material-tailwind/react";

import 'react-day-picker/dist/style.css';

export default function FormWorker() {

  const status = useSelector(state => state.status);
  const loading = useSelector(state => state.loading);
  const login = useSelector(state => state.login);
  const paises = useSelector(state => state.allCountries);
  const languaje = useSelector(state => state.languaje);

  const [idCountry, setIdCountry] = useState('');
  const [alerta, setAlerta] = useState(<div></div>);
  const [enviado, setEnviado] = useState(false);
  const [loader, setLoader] = useState(null);
  const [store, setStore] = useState({
    "name": "",
    "subStoreNames": [""],
    "country": "",
    "state": "",
    "city": "",
    "address": "",
    "userId": login.id
  })
  const navigate = useNavigate();
  const dispatch = useDispatch();




  const date = new Date();


  useEffect(() => {
    dispatch(getAllCountries())
  }, [dispatch]);

  useEffect(() => {
    paises.forEach((pais) => {
      if (pais.name === store.country)
        setIdCountry(parseInt(pais.id, 10) - 1)
    })
  }, [store])

  useEffect(() => {
    loading ? setLoader(<Loader />) : setLoader(null);
  }, [loading]);

  useEffect(() => {
    setTimeout(() => {
      if (enviado && status >= 200 && status <= 299) {
        setStore({
          "name": "",
          "subStoreNames": [""],
          "country": "",
          "state": "",
          "city": "",
          "address": "",
          "userId": login.id
        })

        setAlerta(
          <Typography variant="paragraph" color="green">
            El Almacén ha sido creado exitosamente.
          </Typography>
        );
        setTimeout(() => {
          navigate('/admin/almacenes')
        }, 1000);
      } else if (enviado && status) {
        setAlerta(
          <Typography variant="paragraph" color="red">
            Ha ocurrido un error al crear el Almacén.
          </Typography>
        );
      }
    }, 100);

  }, [enviado, status]);

  let handlerInputText = e => {
    let formConstruct = {
      ...store,
      [e.target.name]: e.target.value
    }

    setStore(formConstruct)

  }

  let handleOption = (e, propiedad) => {

    let newConfig = {
      ...store,
      [propiedad]: e,
    };

    setStore(newConfig);
  };

  let handlerInputNumber = e => {
    let formConstruct = {
      ...store,
      [e.target.name]: parseFloat(e.target.value)
    }

    setStore(formConstruct)

  }

  let handleInputArray = (e, key) => {

    const nuevoArray = store.subStoreNames
    nuevoArray[key] = e.target.value


    let newConfig = {
      ...store,
      subStoreNames: nuevoArray,
    };

    setStore(newConfig);

  };



  const agregarSubStoreNames = (() => {
    // Creamos una copia del array original y agregamos un nuevo elemento
    const nuevoArray = [...store.subStoreNames, ''];
    // Creamos una nueva copia del objeto de estado y actualizamos el array dentro de él
    const nuevoObjeto = { ...store, subStoreNames: nuevoArray };

    // Actualizamos el estado con el nuevo objeto que contiene el nuevo array
    setStore(nuevoObjeto);
  })

  const eliminarSubStoreNames = (key => {

    // Creamos una nueva copia del array que excluya el elemento con la key dada
    const nuevoArray = store.subStoreNames;

    nuevoArray.splice(key, 1)

    // Creamos una nueva copia del objeto de estado y actualizamos el array dentro de él
    const nuevoObjeto = { ...store, subStoreNames: nuevoArray };

    // Actualizamos el estado con el nuevo objeto que contiene el nuevo array
    setStore(nuevoObjeto);
  })

  const validacion = e => {

    e.preventDefault();
    if (Object.values(store).includes("")) {
      setAlerta(
        <Typography variant="paragraph" color="red">
          Todos los campos son obligatorios
        </Typography>
      );
    } else {
      let contador = 0;
      store.subStoreNames.forEach(element => {
        if (element === "")
          contador++;
      })

      if (contador === 0) {
        setAlerta(<div></div>);
        dispatch(createStore(store));
        setEnviado(true);
      } else setAlerta(
        <Typography variant="paragraph" color="red">
          Todos los campos son obligatorios
        </Typography>
      );

    }
  };

  useEffect(() => {
    document.getElementById(store.subStoreNames.length).focus();
  }, [store.subStoreNames])

  const handleEnter = (e => {
    if (e.keyCode === 13) {
      agregarSubStoreNames();

    }
  })
  return (
    <div className="w-full">

      <div className=" 
        flex justify-center items-center w-full"
      >

        <Card className="gray-50 px-5 py-5 w-full sm:w-10/12 lg:w-9/12 " shadow={true}>
          <Typography variant="h4" className="text-pink-700">
            Art•Mex Imports•Corp
          </Typography>

          <Typography color="gray" className="mt-1 text-indigo-900 font-bold text-lg">
            {languaje.value === 'En' ? 'New Store' : 'Nuevo Almacén'}
          </Typography>

          <div className="my-2 border-y-gray-300 border-y py-3">

            <form
              className=" mb-2 w-full "

            >

              <div className="mb-4 w-full flex flex-col gap-6">

                <fieldset>
                  <legend className="text-indigo-900 w-full mb-4">
                    {languaje.value === 'En' ? 'Warehouse data' : 'Datos del Almacén'}
                  </legend>

                  <div className="flex flex-col items-center lg:flex-row justify-center gap-2 lg:justify-start lg:items-start lg:gap-10">

                    <div className="flex w-full lg:w-2/5 mb-5 justify-betwen flex-col items-center gap-4">


                      <Input size="lg" label={languaje.value === 'En' ? 'Store Namse' : 'Nombre del Almacén'}
                        name="name"
                        value={store.name} onChange={e => handlerInputText(e)}
                      />

                      <Select
                        onChange={(e) => handleOption(e, 'country')}
                        size="md" label={languaje.value === 'En' ? 'Country' : 'País'}
                      >
                        {
                          paises.map(({ name }, key) => {
                            return (
                              <Option value={name}>{name}</Option>
                            )
                          })
                        }
                      </Select>

                      <Select
                        onChange={(e) => handleOption(e, 'state')}
                        size="md" label={languaje.value === 'En' ? 'State' : 'Estado'}
                      >
                        {
                          idCountry === '' ?
                            <Option disabled>Elija un país</Option>
                            : paises[idCountry].state.map((key) => {
                              return (
                                <Option value={key}>{key}</Option>
                              )

                            })
                        }
                      </Select>

                    </div>

                    <div className="flex w-full lg:w-2/5 mb-5 justify-betwen flex-col items-center gap-4">

                      <Input size="lg" label={languaje.value === 'En' ? 'Ciudad' : 'City'}
                        name='city'
                        value={store.city} onChange={e => handlerInputText(e)}
                      />

                      <Textarea label={languaje.value === 'En' ? 'Direction' : 'Dirección'}
                        name="address" value={store.address}
                        onChange={e => handlerInputText(e)} />

                    </div>

                  </div>
                </fieldset>

                <fieldset>

                  <legend className="text-indigo-900 w-full mb-4">
                    {languaje.value === 'En' ? 'Sub Stores' : 'Sub-Almacenes'}
                  </legend>

                  {/* <div 
                      className="w-full py-2 my-2">
                        <FaPlusSquare className='text-pink-700 text-2xl 
                        hover:cursor-pointer hover:text-indigo-700 hover:rotate-180
                        transition-all duration-300'
                        onClick={e=> agregarSubStoreNames()}
                        title="Añadir producto"
                        />
                      </div> */}

                  <div className="flex w-full justify-left flex-col items-stretch gap-4">

                    {store.subStoreNames.map(
                      (element, key) => {
                        return (
                          <div>
                            <div className={`w-full flex ${key !== (store.subStoreNames.length - 1) || key === 0 ? "justify-start" : "justify-between"} `}>
                            </div>
                            <div
                              className="flex w-full justify-lef titems-center gap-4 flex-wrap"
                            >

                              <div className='w-full lg:w-1/3 flex items-center gap-4'>
                                <Input size="lg" label={languaje.value === 'En' ? `Sub store ${key + 1} name` : `Nombre Sub-Almacén ${key + 1}`}
                                  value={element} onChange={e => handleInputArray(e, key)}
                                  onKeyDown={e => handleEnter(e)}
                                  id={key + 1}
                                />

                                {key !== (store.subStoreNames.length - 1) || key === 0
                                  ? "" :
                                  <FaTimes className='text-gray-400
                                  hover:cursor-pointer hover:text-pink-700 hover:rotate-180
                                  transition-all duration-300'
                                    title="Eliminar entrada"
                                    onClick={e => eliminarSubStoreNames(key)}
                                  />}
                              </div>

                            </div>

                          </div>
                        )
                      })}


                  </div>
                  <AddButton add={agregarSubStoreNames} />
                </fieldset>

              </div>

            </form>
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
                  transition-all duration-300"
                    onClick={e => validacion(e)}
                  >
                    {languaje.value === "En" ? "Create Store" : "Crear Almacén"}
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