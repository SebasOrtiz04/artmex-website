
import { useEffect, useState } from 'react'; //Se importan los hooks
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { createProduct } from '../../redux/actions/products/productsActions'; //Se importan las action creates

import Dropzone from 'react-dropzone'; //Se importa drop zone

import {
  handlerReplace,
  testDescription,
  testFloat2Decimals,
  testName,
  testProductName
} from '@/helpers/helpersForm';

// Importaciones de material-taildwind
import { actionTypes } from '@/redux/constants/action-types';
import {
  Button,
  Card,
  CardFooter,
  Input,
  Spinner,
  Typography
} from "@material-tailwind/react";
import ReactSelectFD from '../Helpers/ReactSelectFD';


export default function FormProduct() {

  const dispatch = useDispatch();

  const { login, languaje } = useSelector(state => state);

  const [name, setName] = useState({
    primera: "",
    segunda: "",
    tercera: "",
    cuarta: "",
  })

  const [descripcion, setDescripcion] = useState({
    dprimera: "",
    dsegunda: "",
    dtercera: ""
  })

  const [formData, setFormData] = useState(new FormData());

  useEffect(() => {
    const newFormData = new FormData(); // Crear una nueva instancia de FormData

    // Iterar sobre las entradas de la instancia original
    for (const [nombre, valor] of formData.entries()) {
      // Agregar las entradas a la nueva instancia
      newFormData.append(nombre, valor);
    }

    newFormData.delete("userId"); // Eliminar el valor existente si ya existe
    newFormData.append("userId", login.id); // Agregar los datos al FormData

    setFormData(newFormData); // Actualizar el estado con el nuevo FormData
  }, [])

  const [validated, setValidated] = useState({
    primera: false,
    segunda: false,
    tercera: false,
    cuarta: false,
    dprimera: false,
    dsegunda: false,
    dtercera: false,
    peso: false,
    colorPrimario: false
  })

  const [ready, setReady] = useState(false)

  const colores = [
    "Amarillo",
    "Azul",
    "Beige",
    "Blanco",
    "Café",
    "Coral",
    "Dorado",
    "Gris",
    "Marrón",
    "Morado",
    "Naranja",
    "Negro",
    "Oro",
    "Plateado",
    "Rojo",
    "Rosa",
    "Turquesa",
    "Verde",
    "Verde menta",
    "Violeta",
  ];

  const [alerta, setAlerta] = useState(<div></div>);

  const status = useSelector(state => state.status);
  const [enviado, setEnviado] = useState(false);

  const loading = useSelector(state => state.loading);

  const navigate = useNavigate();

  const validacion = e => {
    e.preventDefault();

    setAlerta(<div></div>);
    dispatch(createProduct(formData));
    setEnviado(true);

  };

  useEffect(() => {
    setTimeout(() => {
      if (enviado && status >= 200 && status <= 299) {
        const newFormData = new FormData(); // Crear una nueva instancia de FormData 
        setFormData(newFormData)
        setAlerta(
          <Typography variant="paragraph" color="green">
            {languaje.value === "En" ? "Product created successfully" : "El producto ha sido creado exitosamente."}
          </Typography>
        );
        setEnviado(false)
        dispatch({ type: actionTypes.SET_STATUS, payload: 0 })
        setTimeout(() => {
          navigate('/admin/productos')
        }, 1000);
      } else if (enviado && status > 399) {
        setAlerta(
          <Typography variant="paragraph" color="red">
            {languaje.value === "En" ? "Something went wrong" : "Ha ocurrido un error al crear el producto."}
          </Typography>
        );

        setEnviado(false)
        dispatch({ type: actionTypes.SET_STATUS, payload: 0 })
      }
    }, 100);

  }, [enviado, status]);

  useEffect(() => {

    const areAllPropertiesTrue = Object.values(validated).every(value => value === true);

    if (areAllPropertiesTrue
      && formData.get('name') !== ""
      && formData.get('tipo') !== ""
      && formData.get('peso') !== ""
      && formData.get('colorPrimario') !== ""
    ) {
      setReady(true)
    } else {
      setReady(false)
    }

  }, [validated])

  useEffect(() => {

    const newConfig = { ...validated }

    if (formData.get('peso'))
      newConfig.peso = formData.get('peso') === "" ? false : testFloat2Decimals(formData.get('peso'));

    if (formData.get('colorPrimario'))
      newConfig.colorPrimario = formData.get('name') === "" ? false : testName(formData.get('colorPrimario'));

    setValidated(newConfig);

  }, [formData])

  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const newFormData = new FormData(); // Crear una nueva instancia de FormData

    // Iterar sobre las entradas de la instancia original
    for (const [nombre, valor] of formData.entries()) {

      // Agregar las entradas a la nueva instancia
      newFormData.append(nombre,
        valor);
    }
    newFormData.delete(name); // Eliminar el valor existente si ya existe
    newFormData.append(name, value); // Agregar los datos al FormData
    setFormData(newFormData); // Actualizar el estado con el nuevo FormData
  };

  useEffect(() => {

    const newConfig = { ...validated };

    if (name.primera !== "")
      newConfig.primera = testProductName(name.primera);
    else
      newConfig.primera = false;

    if (name.segunda !== "")
      newConfig.segunda = testProductName(name.segunda);
    else
      newConfig.segunda = true;

    if (name.tercera !== "")
      newConfig.tercera = testProductName(name.tercera);
    else
      newConfig.tercera = true;

    if (name.cuarta !== "")
      newConfig.cuarta = testProductName(name.cuarta);
    else
      newConfig.cuarta = true;


    setValidated(newConfig);


    let concatName = `${name.primera}@${name.segunda}@${name.tercera}@${name.cuarta}`;
    const newFormData = new FormData(); // Crear una nueva instancia de FormData

    // Iterar sobre las entradas de la instancia original
    for (const [nombre, valor] of formData.entries()) {

      // Agregar las entradas a la nueva instancia
      newFormData.append(nombre,
        valor);
    }

    newFormData.delete("name"); // Eliminar el valor existente si ya existe
    newFormData.append("name", concatName); // Agregar los datos al FormData
    setFormData(newFormData); // Actualizar el estado con el nuevo FormData

  }, [name])

  useEffect(() => {

    const newConfig = { ...validated };

    if (descripcion.dprimera !== "")
      newConfig.dprimera = testDescription(descripcion.dprimera);
    else
      newConfig.dprimera = false;

    if (descripcion.dsegunda !== "")
      newConfig.dsegunda = testDescription(descripcion.dsegunda);
    else
      newConfig.dsegunda = true;

    if (descripcion.dtercera !== "")
      newConfig.dtercera = testDescription(descripcion.dtercera);
    else
      newConfig.dtercera = true;



    setValidated(newConfig);


    let concatName = `${descripcion.dprimera}@${descripcion.dsegunda}@${descripcion.dtercera}`;
    const newFormData = new FormData(); // Crear una nueva instancia de FormData

    // Iterar sobre las entradas de la instancia original
    for (const [nombre, valor] of formData.entries()) {

      // Agregar las entradas a la nueva instancia
      newFormData.append(nombre,
        valor);
    }

    newFormData.delete("tipo"); // Eliminar el valor existente si ya existe
    newFormData.append("tipo", concatName); // Agregar los datos al FormData
    setFormData(newFormData); // Actualizar el estado con el nuevo FormData

  }, [descripcion])

  const handlerName = e => {

    const newConfig = handlerReplace(name, e.target.name, e.target.value);

    setName(newConfig);

  }

  const handlerDescription = e => {

    const newConfig = handlerReplace(descripcion, e.target.name, e.target.value);

    setDescripcion(newConfig);

  }


  const handleDrop = (acceptedFiles) => {

    const newFormData = new FormData(); // Crear un nuevo form data

    // Iterar sobre las entradas de la instancia original
    for (const [nombre, valor] of formData.entries()) {
      // Agregar las entradas a la nueva instancia
      newFormData.append(nombre, valor);
    }

    newFormData.delete('image'); // Eliminar el valor existente si ya existe


    newFormData.append('image', acceptedFiles[0]);


    setFormData(newFormData);

    setImage(URL.createObjectURL(acceptedFiles[0]));
  };

  useEffect(() => {

    if (alerta !== (<div></div>)) {
      setTimeout(() => {
        setAlerta(<div></div>);
      }, 5000)
    }
  }, [alerta])
  return (
    <div className="w-full flex items-center flex-col">



      <Card className="gray-50 px-5 py-5 w-full " shadow={true}>
        <Typography variant="h4" className="text-pink-700">
          Art•Mex Imports•Corp
        </Typography>

        <Typography color="gray" className="mt-1 text-indigo-900 font-bold text-lg">
          {languaje.value === "En" ? "New Product" : "Nuevo Producto"}
        </Typography>

        <div className="my-2 border-y-gray-300 border-y py-3">

          <form className=" mb-2 w-full ">

            <div className="mb-4 w-full flex flex-col gap-6">

              <fieldset>
                <legend className="text-indigo-900 w-full mb-4">
                  {languaje.value === "En" ? "Product Name" : "Nombre Producto"}
                </legend>

                <div className="flex flex-col md:flex-row justify-start items-start gap-4 md:gap-6">

                  <div className="flex w-full md:w-2/5 flex-col items-center justify-center gap-2">

                    <div className="flex w-full justify-betwen flex-col items-center">


                      <Input
                        size="lg"
                        label={languaje.value === "En" ? "Row 1" : "Fila 1"}
                        color="blue"
                        name="primera"
                        success={validated.primera}
                        error={!validated.primera && name.primera !== ""}
                        value={name.primera}
                        onChange={handlerName}
                      />

                    </div>
                    <div className="flex w-full justify-betwen flex-col items-center">


                      <Input
                        size="lg"
                        label={languaje.value === "En" ? "Row 2" : "Fila 2"}
                        color="blue"
                        name="segunda"
                        success={validated.segunda}
                        error={!validated.segunda && name.segunda !== ""}
                        value={name.segunda}
                        onChange={handlerName}
                        disabled={!name.primera}
                      />

                    </div>
                    <div className="flex w-full justify-betwen flex-col items-center">


                      <Input
                        size="lg"
                        label={languaje.value === "En" ? "Row 3" : "Fila 3"}
                        color="blue"
                        name="tercera"
                        success={validated.tercera}
                        error={!validated.tercera && name.tercera ? true : false}
                        value={name.tercera}
                        onChange={handlerName}
                        disabled={!name.segunda}
                      />

                    </div>

                    <div className="flex w-full justify-betwen flex-col items-center">


                      <Input
                        size="lg"
                        label={languaje.value === "En" ? "Row 4" : "Fila 4"}
                        color="blue"
                        name="cuarta"
                        success={validated.cuarta}
                        error={!validated.cuarta && name.cuarta !== ""}
                        value={name.cuarta}
                        onChange={handlerName}
                        disabled={!name.tercera}
                      />

                      {
                        !validated.primera && name.primera !== ""
                          ||
                          !validated.segunda
                          ||
                          !validated.tercera
                          ||
                          !validated.cuarta
                          ? (
                            <Typography variant="small" color="red">

                              {
                                languaje.value === "En"

                                  ?

                                  `The name can only contain capital letters
                                  , lower case and spaces in between with a maximum
                                  15 characters per line`

                                  :

                                  `El nombre solo puede contener letras mayúsculas, 
                                  minusculas y espacios intermedios con un máximo 
                                  de 15 caracteres por línea.`
                              }


                            </Typography>
                          )
                          : ('')
                      }

                    </div>



                  </div>

                  <div className="flex w-full md:w-2/5 mb-5 mt-3 justify-betwen flex-col items-center gap-4" >
                    <Typography className="w-full text-indigo-900/80 text-center">
                      {languaje.value === "En" ? "Preview Label" : "Vista Previa Etiqueta"}
                    </Typography>

                    <div className="w-[280px] border-2 border-y-0 border-black min-h-[50px] px-5">
                      <Typography className="w-ful text-right text-2xl">
                        {name.primera}
                      </Typography>
                      <Typography className="w-ful text-right text-2xl">
                        {name.segunda}
                      </Typography>
                      <Typography className="w-ful text-right text-2xl">
                        {name.tercera}
                      </Typography>
                      <Typography className="w-ful text-right text-2xl">
                        {name.cuarta}
                      </Typography>

                    </div>

                  </div>

                </div>
              </fieldset>

              <fieldset>
                <legend className="text-indigo-900 w-full mb-4">
                  {languaje.value === "En" ? "Description" : "Descripción"}
                </legend>

                <div className="flex flex-col md:flex-row justify-start items-start gap-4 md:gap-6">

                  <div className="flex w-full md:w-2/5 flex-col items-center justify-center gap-2">

                    <div className="flex w-full  justify-betwen flex-col items-center">


                      <Input
                        size="lg"
                        label={languaje.value === "En" ? "Row 1" : "Fila 1"}
                        color="blue"
                        name="dprimera"
                        success={validated.dprimera}
                        error={!validated.dprimera && descripcion.dprimera !== ""}
                        value={descripcion.dprimera}
                        onChange={handlerDescription}
                      />


                    </div>
                    <div className="flex w-full  justify-betwen flex-col items-center">


                      <Input
                        size="lg"
                        label={languaje.value === "En" ? "Row 2" : "Fila 2"}
                        color="blue"
                        name="dsegunda"
                        success={validated.dsegunda}
                        error={!validated.dsegunda && descripcion.dsegunda !== ""}
                        value={descripcion.dsegunda}
                        onChange={handlerDescription}
                        disabled={!descripcion.dprimera}
                      />

                    </div>

                    <div className="flex w-full  justify-betwen flex-col items-center">


                      <Input
                        size="lg"
                        label={languaje.value === "En" ? "Row 3" : "Fila 3"}
                        color="blue"
                        name="dtercera"
                        success={validated.dtercera}
                        error={!validated.dtercera && descripcion.dtercera}
                        value={descripcion.dtercera}
                        onChange={handlerDescription}
                        disabled={!descripcion.dsegunda}
                      />

                      {
                        !validated.dprimera && descripcion.dprimera
                          ||
                          !validated.dsegunda
                          ||
                          !validated.dtercera
                          ? (
                            <Typography variant="small" color="red">
                              La descripción solo puede contener letras mayúsculas
                              , minusculas y espacios intermedios con un máximo de 20 caracteres por renglón.
                            </Typography>
                          )
                          : ('')
                      }

                    </div>



                  </div>

                  <div className="flex w-full md:w-2/5 mb-5 mt-3 justify-betwen flex-col items-center gap-4" >
                    <Typography className="w-full text-indigo-900/80 text-center">
                      {languaje.value === "En" ? "Preview Label" : "Vista Previa Etiqueta"}
                    </Typography>

                    <div className="w-[280px] border-2 border-y-0 border-black min-h-[50px] px-6">
                      <Typography className="w-ful text-right text-lg">
                        {descripcion.dprimera}
                      </Typography>
                      <Typography className="w-ful text-right text-lg">
                        {descripcion.dsegunda}
                      </Typography>
                      <Typography type='' className="w-ful text-right text-lg">
                        {descripcion.dtercera}
                      </Typography>
                      <Typography className="w-ful text-right text-lg">
                        {descripcion.dcuarta}
                      </Typography>

                    </div>

                  </div>

                </div>
              </fieldset>

              <fieldset>
                <legend className="text-indigo-900 w-full mb-4">
                  {languaje.value === "En" ? "Image" : "Imagen"}
                </legend>

                <div className="flex flex-col items-center lg:flex-row hover:cursor-grab
                      justify-center gap-2 md:justify-start md:items-start lg:gap-10">


                  <Dropzone onDrop={handleDrop} >
                    {({ getRootProps, getInputProps }) => (
                      <section className="w-full sm:w-2/3 lg:w-1/3 border flex flex-col items-center border-blue-gray-300 p-2 rounded-xl">
                        <div className="p-4 border text-center rounded-xl border-dashed w-full border-blue-gray-200" {...getRootProps()}>
                          <input {...getInputProps()} draggable />

                          <Typography variant="small" className="font-bold text-indigo-900">
                            {languaje.value === "En" ? "Drag and drop product image" : "Arrastre y suelte la imagen del producto"}
                          </Typography>
                          {image && (
                            <div className="flex justify-center">
                              <img src={image} className="max-w-full max-h-64" alt="Imagen cargada" />
                            </div>
                          )}
                        </div>
                      </section>
                    )}
                  </Dropzone>

                </div>
              </fieldset>

              <fieldset>

                <legend className="text-indigo-900 w-full mb-4">
                  {languaje.value === "En" ? "Characteristics" : "Características"}
                </legend>

                <div className="flex flex-col items-center md:flex-row justify-center gap-2 md:justify-start md:items-baseline md:gap-10">

                  <div className="flex w-full md:w-2/5 mb-5 justify-betwen flex-col items-center">

                    <Input size="lg"
                      label={languaje.value === "En" ? "Weight (kg)" : "Peso (Kg)"} color="blue"
                      name="peso"
                      value={formData?.get('peso') || ''}
                      onChange={handleChange}
                      success={validated && formData.get('peso') && validated.peso}
                      error={validated && formData.get('peso') && !validated.peso}
                    />
                    {
                      validated && formData.get('peso') && !validated.peso
                        ? (
                          <Typography variant="small" color="red">

                            {

                              languaje.value === "En"

                                ?

                                `
                                        the weight must be a decimal number with two decimal places, it does not admit
                                        special characters or period endings.`

                                : `el peso debe ser un número decimal con dos decimales, no admite
                                        caracteres especiales ni terminaciones en punto.`

                            }

                          </Typography>
                        )
                        : ('')
                    }

                  </div>

                  <div className="flex w-full md:w-2/5 mb-5 justify-betwen flex-col items-center gap-4">

                    <ReactSelectFD
                      options={colores.map(el => ({ name: el }))}
                      optionValue='name'
                      placeholder={{
                        en: 'Primary Color',
                        es: 'Color Primario'
                      }}
                      formData={formData}
                      setFormData={setFormData}
                      target={'colorPrimario'}
                    />

                    <ReactSelectFD
                      options={colores.map(el => ({ name: el }))}
                      optionValue='name'
                      placeholder={{
                        en: 'Secondary Color',
                        es: 'Color Secundario'
                      }}
                      formData={formData}
                      setFormData={setFormData}
                      target={'colorSecundario'}
                    />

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
                  transition-all duration-300" disabled={!ready || enviado}
                  onClick={e => validacion(e)}
                >
                  {languaje.value === "En" ? "Create Product" : "Crear Producto"}
                </Button>

                :


                <Spinner color="indigo" className="" />
            }

          </div>


        </CardFooter>

      </Card>
    </div>
  );
}