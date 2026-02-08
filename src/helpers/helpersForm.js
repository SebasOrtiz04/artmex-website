/* eslint-disable no-useless-escape */
//INICIO MANEJADORES INPUTS................................

    //Manejador input texto
    export const handlerInputText = (obj, e)=>{

        let formConstruct = {
        ...obj,
        [e.target.name]:e.target.value
        }

        return formConstruct
    }

    //Manejador input texto
    export const handlerInputNumber = (obj, e)=>{

        if( isNaN(e.target.value)){
            return obj
        }

        let formConstruct = {
        ...obj,
        [e.target.name]:parseInt(e.target.value)
        }

        return formConstruct
    }

    //Manejador de seteo
    export const handlerReplace = (obj,name,value) => {
        
        let formConstruct = {
            ...obj,
            [name]:value
            }
    
            return formConstruct
    }
    
    //Manejador Enter
    export const handlerEnter = (e,fn)=>{
        
        if(e.keyCode===13)
            fn();
    }

    //ManejadorDelete
    export const handlerDelete = (e,fn)=>{
        
        if(e.keyCode===46)
            fn();
    }

    //Mamejador Select
    export const handlerSelect = (selected, fn) => fn(selected)

//FINAL MANEJADORES INPUTS................................


//INICIO LÓGICA EXPRESIONES REGULARES.....................

    //Array de expresiones regulares
    const regex = {
        name: /^(?!.*\s\s)[a-zA-ZáéíóúÁÉÍÓÚ\s]+$/u,
        licence: /^[a-zA-Z0-9]+$/,
        placa:/^[a-zA-Z0-9]+(-[a-zA-Z0-9]+)*(\s[a-zA-Z0-9]+(-[a-zA-Z0-9]+)*)*$/,
        numero:/^[0-9]+$/,
        userName:/^[a-z]{6}$/,
        observation:/^[a-zA-ZáéíóúÁÉÍÓÚ0-9\s\.\-:]{1,200}$/,
        tarimaObservation:/^[a-zA-ZáéíóúÁÉÍÓÚ0-9\s\.\-:]{1,400}$/,
        productName:/^[a-zA-Z"0-9\s\.\-:]{1,15}$/,
        productDescription:/^[a-zA-Z":.,0-9\s\.\-:]{1,20}$/,
        float:/^[-+]?[0-9]*\.?[0-9]+$/,
        folat2decimals:/^[-+]?[0-9]*\.?[0-9]{0,2}$/,
        date:/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/,
        email:/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        phone: /^\d{10}$/,
        zipcode: /^\d{5}$/,
        rfc:/^[A-Z]{4}[0-9]{6}[A-Z0-9]{3}$/,
        secretWord:/^(?!.*\s)[A-Za-z]{6,}$/
    }
    
    //Test para nombre
    export const testName = str =>{
        return regex.name.test(str)
    }

    //Test licencia
    export const testLicense = str =>{
        return regex.licence.test(str)
    }

    //Test placa
    export const testPlaca = str => {
        return regex.placa.test(str)
    }

    //Tes numero
    export const testNumber = str =>{
        return regex.numero.test(str)
    }

    //Test flotante
    export const testFloat = str =>{
        return regex.float.test(str)
    }

    //Test flotante
    export const testFloat2Decimals = str =>{
        return regex.folat2decimals.test(str)
    }

    //Test observacionb
    export const testObservation = str => {
        return regex.observation.test(str)
    }

    //Test Tarimaobservacionb
    export const testTarimaObservation = str => {
        return regex.tarimaObservation.test(str)
    }

    //Test date
    export const testDate = str => {
        return regex.date.test(str)
    }

    //Test Email
    export const testEmail = str => {
        return regex.email.test(str)
    }

    //Test Phone
    export const testPhone = str => {
        return regex.phone.test(str)
    }

    //Test ZipCode
    export const testZipCode = str => {
        return regex.zipcode.test(str)
    }

    //Test RFC
    export const testRfc = str => {
        return regex.rfc.test(str)
    }

    //Test productName
    export const testProductName = str => {
        return regex.productName.test(str)
    }

    //Test Descripcion
    export const testDescription = str => {
        return regex.productDescription.test(str)
    }

    //Test userNAme
    export const testUserName = str => {
        return regex.userName.test(str)
    }

    //Test secretWord
    export const testSecretWord = str => {
        return regex.secretWord.test(str)
    }

    
//FIN LÓGICA EXPRESIONES REGULARES.........................

export const fillOption = ({content,fn,value,label,labelId}) =>{

        let newConfig = [];  
        content.forEach( el =>{
          newConfig.push({
            value: el[value],
            label: labelId ? `#${el.id} ${el[label]}` : el[label] 
          })
        })
        fn(newConfig)
}

export function getDistanceFromLatLonInMeters(lat1, lon1, lat2, lon2) {
  const R = 6371e3; // Radio de la Tierra en metros
  const toRad = deg => deg * Math.PI / 180;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c; // distancia en metros
}
