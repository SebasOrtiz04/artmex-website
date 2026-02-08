import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { createArtisan } from '../../redux/actions/artisans/artisansActions';
import { getAllCountries } from '../../redux/actions/countries/countriesActions';

// Importaciones de material-taildwind
import {
  Button,
  Card,
  CardFooter,
  Input,
  Spinner,
  Textarea,
  Typography
} from "@material-tailwind/react";

import 'react-day-picker/dist/style.css';
import ReactSelect from '../Helpers/ReactSelect';

export default function FormularioArtesanos() {

  const login = useSelector(state => state.login);

  const languaje = useSelector(state => state.languaje);

  const [artesano, setArtesano] = useState({
    "userId": login.id,
    "firstName": "",
    "lastName": "",
    "country": "",
    "state": "",
    "phone": "",
    "email": "",
    "direccion": "",
    "satId": null,
    "fiscalAddres": null,
    "fiscalName": null,
    "fiscalType": null
  });

  const [idCountry, setIdCountry] = useState('');
  const [alerta, setAlerta] = useState(<div></div>);
  const dispatch = useDispatch();
  const status = useSelector(state => state.status)
  const [enviado, setEnviado] = useState(false);
  const paises = useSelector(state => state.allCountries);
  const navigate = useNavigate();
  const loading = useSelector(state => state.loading)

  useEffect(() => {
    dispatch(getAllCountries())
  }, [dispatch])

  useEffect(() => {
    console.log(artesano)
    paises.forEach((pais) => {
      if (pais.name === artesano.country)
        setIdCountry(parseInt(pais.id, 10) - 1)
    })
  }, [artesano])

  useEffect(() => {
    setTimeout(() => {

      if (enviado && status >= 200 && status <= 299) {

        setArtesano({
          "userId": login.id,
          "firstName": "",
          "lastName": "",
          "country": "",
          "state": "",
          "phone": "",
          "email": "",
          "direccion": "",
          "satId": null,
          "fiscalAddres": null,
          "fiscalName": null,
          "fiscalType": null
        })

        setAlerta(
          <Typography variant="paragraph" color="green">
            {
              languaje.value === "En"

                ?

                "Artisan created succsesfully."

                :

                "El artesano ha sido creado Exitosamente."

            }
          </Typography>
        );

        setTimeout(() => {
          navigate('/admin/artesanos')
        }, 1000);

      } else if (enviado && status) {
        setAlerta(
          <Typography variant="paragraph" color="red">
            {
              languaje.value === "En"

                ?

                "Something went wrong."

                :

                "Ha oc urrido un error al crear el artesanos."

            }
          </Typography>
        );
      }
    }, 100);

  }, [enviado, status]);

  let handlerInputText = e => {
    let formConstruct = {
      ...artesano,
      [e.target.name]: e.target.value
    }

    setArtesano(formConstruct)
  }

  let handleOption = (e, propiedad) => {

    let newConfig = {
      ...artesano,
      [propiedad]: e,
    };

    setArtesano(newConfig);
  };

  const validacion = e => {
    e.preventDefault();

    if (Object.values(artesano).includes("")) {
      setAlerta(
        <Typography variant="paragraph" color="red">
          {
            languaje.value === "En"

              ?

              "All fields are required"

              :

              "Todos los campos son obligatorios"

          }
        </Typography>
      );
    } else {
      setAlerta(<div></div>);
      dispatch(createArtisan(artesano));
      setEnviado(true);
    }
  };

  useEffect(() => {

    if (alerta !== (<div></div>)) {
      setTimeout(() => {
        setAlerta(<div></div>);
      }, 5000)
    }
  }, [alerta])

  return (
    <div className="w-full">

      <div className=" flex justify-center items-center w-full"
      >

        <Card className="gray-50 px-5 py-5 w-full " shadow={true}>
          <Typography variant="h4" className="text-pink-700">
            Art•Mex Imports Corp
          </Typography>

          <Typography color="gray" className="mt-1 text-indigo-900 font-bold text-lg">
            {languaje.value === "En" ? "New Artisan" : "Nuevo Artesano"}
          </Typography>

          <div className="my-2 border-y-gray-300 border-y py-3">

            <form
              className=" mb-2 w-full "

            >

              <div className="mb-4 w-full flex flex-col gap-6">

                <fieldset>
                  <legend className="text-indigo-900 w-full mb-4">
                    {
                      languaje.value === "En"

                        ?

                        "Personal Data"

                        :

                        "Datos Personales"

                    }
                  </legend>

                  <div
                    className="flex flex-col items-center lg:flex-row justify-center gap-2 lg:justify-start lg:items-baseline lg:gap-10"
                  >
                    <div
                      className="flex w-full lg:w-2/5 mb-5 justify-betwen flex-col items-center gap-4">
                      <Input size="lg" label={languaje.value === "En" ? "First Name" : "Nombre(s)"} color="indigo"
                        name="firstName"
                        value={artesano.firstName} onChange={e => handlerInputText(e)}
                      />

                      <Input size="lg" label={languaje.value === "En" ? "Last Name" : "Apellido(s)"} color="indigo"
                        name="lastName"
                        value={artesano.lastName} onChange={e => handlerInputText(e)}
                      />

                    </div>

                    <div className="flex w-full lg:w-2/5 mb-5 justify-betwen flex-col items-center gap-4">
                      <Input size="lg" label={languaje.value === "En" ? "Phone Number" : "Teléfono"} color="indigo"
                        name="phone"
                        value={artesano.phone} onChange={e => handlerInputText(e)}
                      />
                      <Input size="lg" label={"Email"} color="indigo"
                        name="email" type="email"
                        value={artesano.email} onChange={e => handlerInputText(e)}
                      />
                    </div>
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="text-indigo-900 w-full mb-4">
                    {
                      languaje.value === "En"

                        ?

                        "Residence Data"

                        :

                        "Datos De Recidencia"
                    }
                  </legend>
                  <div
                    className="flex flex-col items-center lg:flex-row justify-center gap-2 lg:justify-start lg:items-start lg:gap-10"
                  >
                    <div className="flex w-full lg:w-2/5 mb-5 justify-betwen flex-col items-center gap-4">

                      <ReactSelect
                        options={paises}
                        optionValue='name'
                        placeholder={{
                          en: 'Country',
                          es: 'País'
                        }}
                        form={artesano}
                        setForm={setArtesano}
                        target='country'
                      />

                      <ReactSelect
                        options={
                          idCountry === '' ?
                            [] :
                            paises[idCountry].state.map(el => ({ name: el }))
                        }
                        optionValue='name'
                        placeholder={{
                          en: 'State',
                          es: 'Estado'
                        }}
                        form={artesano}
                        setForm={setArtesano}
                        target='state'
                        noOptionMessage={{
                          en: 'Choose Country',
                          es: 'Elija un país'
                        }}
                      />

                    </div>


                    <div className="flex w-full lg:w-2/5 mb-5 justify-betwen flex-col items-center gap-4" >
                      <div className="w-full h-full lg:h-1/2">
                        <Textarea label={languaje.value === "En" ? "Address" : "Dirección"} color="indigo"
                          name="direccion" value={artesano.direccion}
                          onChange={e => handlerInputText(e)} />
                      </div>
                    </div>

                  </div>
                </fieldset>

                <fieldset>

                  <legend className="text-indigo-900 w-full mb-4">
                    {
                      languaje.value === "En"

                        ?

                        "Fiscal Data"

                        :

                        "Datos Fiscales"
                    }
                  </legend>

                  <div
                    className="flex flex-col items-center lg:flex-row justify-center gap-2 lg:justify-start lg:items-start lg:gap-10"
                  >
                    <div className="flex w-full lg:w-2/5 mb-5 justify-betwen flex-col items-center gap-4">

                      <Input size="lg"
                        label="RFC" color="indigo"
                        name="satId"
                        value={artesano.satId} onChange={e => handlerInputText(e)}
                      />

                      <Input size="lg"
                        label={languaje.value === "En" ? "Fiscal Name or Company" : "Nombre Fiscal o Empresa"} color="indigo"
                        name="fiscalName"
                        value={artesano.fiscalName} onChange={e => handlerInputText(e)}
                      />

                      <ReactSelect
                        options={[{ name: 'Prsona Moral' }, { name: 'Persona Física' }]}
                        optionValue='name'
                        placeholder={{
                          en: 'Type of Taxpayer',
                          es: 'Tipo de Contribuyente'
                        }}
                        form={artesano}
                        setForm={setArtesano}
                        target='fiscalType'
                      />
                    </div>


                    <div className="flex w-full lg:w-2/5 mb-5 justify-betwen flex-col items-center gap-4" >
                      <div className="w-full h-full lg:h-1/2">
                        <Textarea label={languaje.value === "En" ? "Fiscal Address" : "Dirección Fiscal"} color="indigo"
                          name="fiscalAddres" value={artesano.fiscalAddress}
                          onChange={e => handlerInputText(e)} />
                      </div>
                    </div>

                  </div>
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
                  transition-all duration-300" disabled={enviado}
                    onClick={e => validacion(e)}
                  >
                    {languaje.value === "En" ? "Create Artisan" : "Crear Artesano"}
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