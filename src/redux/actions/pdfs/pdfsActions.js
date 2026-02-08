import axios from "axios"
import { actionTypes } from "../../constants/action-types"

export const downloadPdf = ({type,id}) => {
    

    console.log(type)

    let url;

    switch(type){
        case "EMB":
            url = `/traspaleo/pdcreate`
        break;
        case "SALE":
            url = `sale/pdf/ticket/58mm`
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
        const pdf = await axios.post(
                                    url,
                                    {id:id},
                                    {
                                      ...config,
                                      ...blob
                                    }
                                  )
        .then( (response)=>{

          const url = window.URL.createObjectURL(new Blob([response.data]));
          const link = document.createElement('a');
          link.href = url;
          link.setAttribute('download', `${type}${id}.pdf`); // Nombre del archivo a descargar
          document.body.appendChild(link);
          link.click();

          return dispatch({
            type: actionTypes.DOWNLOAD_PDF,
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

  };