import axios from "axios"
import { actionTypes } from "../../constants/action-types"

export const downloadCsv = ({type,dates}) => {
    

    console.log(type)

    let url;

    switch(type){
        case "Usuarios":
            url = `/user/csv`
        break;

        case "Users":
            url = `/user/csv`
        break;
        
        case "Lotes":
            url='/lote/csv'
        break;
        
        case "Lots":
            url='/lote/csv'
        break;

        case "Cajas":
            url='/box/csvboxes'
        break;

        case "Boxes":
            url='/box/csvboxes'
        break;

        case "Scrap":
            url='/scrap/csv'
        break;

        case "Devoluciones":
            url = '/return/csv'
        break;

        case "Returns":
            url = '/return/csv'
        break;

        case "Cargas":
            url = '/traspaleo/csvcharges'
        break;

        case "Loads":
            url = '/traspaleo/csvcharges'
        break;

        case "Descargas":
            url = '/traspaleo/csvuncharges'
        break;

        case "Unloads":
            url = '/traspaleo/csvuncharges'
        break;

        case "Pedidos":
            url = '/orders/csv'
        break;

        case "Oreders":
            url = '/orders/csv'
        break;

        case "Tarimas":
            url = '/tarima/csv'
        break;

        case "Pallets":
            url = '/tarima/csv'
        break;

        default:
        break;
    }
    
    return async (dispatch) => {
      dispatch({ type: actionTypes.SET_LOADING, payload: true });
      try {
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        const blob = {
            responseType: 'blob', // Indica que la respuesta será un blob (archivo)
        }
        const csv = await axios.post(
                                    url,
                                    dates,
                                    {
                                      ...config,
                                      ...blob
                                    }
                                  )
        .then( (response)=>{

          const url = window.URL.createObjectURL(new Blob([response.data]));
          const link = document.createElement('a');
          link.href = url;
          link.setAttribute('download', `${type}.csv`); // Nombre del archivo a descargar
          document.body.appendChild(link);
          link.click();

          return dispatch({
            type: actionTypes.CSV_USERS,
            payload: response.data,
          });
        }
        ) 

      } catch (error) {
        console.log(error);
      } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
      }
    };
    const downloadCSV = () => {
      axios.post('URL_DE_TU_API', {
        // Datos adicionales que puedas necesitar enviar en la solicitud POST
      }, {
        responseType: 'blob', // Indica que la respuesta será un blob (archivo)
      })
      .then((response) => {
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'archivo.csv'); // Nombre del archivo a descargar
        document.body.appendChild(link);
        link.click();
      })
      .catch((error) => {
        console.error('Error al descargar el archivo CSV:', error);
      });
    }
  };