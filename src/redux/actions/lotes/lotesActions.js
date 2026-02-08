import axios from "axios"
import { actionTypes } from "../../constants/action-types"

export const createLote = (lote) => {
    return async (dispatch) => {
      try {
        dispatch({ type: actionTypes.SET_LOADING, payload: true });
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        const respuesta = await axios.post('/lote/create', lote,config);
        if (respuesta.status >= 200 && respuesta.status <= 299) {
        }
        dispatch({ type: actionTypes.SET_STATUS, payload: respuesta.status });
        
        dispatch({
          type: actionTypes.CREATE_USER,
          payload: respuesta.data           
          },
        );
       
      } catch (error) {
        dispatch({ type: actionTypes.SET_STATUS, payload: 400 });
         } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
      }
    };
  };

  export const getAllLotes = () => {
    return async (dispatch) => {
      dispatch({ type: actionTypes.SET_LOADING, payload: true });
      try {
        
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        const lotes = await axios.post("/lote/all",{}, config); // Enviar la configuración con el header que incluye el token

        return dispatch({
          type: actionTypes.GET_ALL_LOTES,
          payload: lotes.data,
        });
      } catch (error) {
        console.log(error);
      } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
      }
    };
  };

  export const filterLotes = (filtro) => {
    
    return async (dispatch) => {
      dispatch({ type: actionTypes.SET_LOADING, payload: true });
      try {
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        const lotes= await axios.post(`/lote/all`,filtro, config); // Enviar la configuración con el header que incluye el token
       
        return dispatch({
          type: actionTypes.FILTER_LOTES,
          payload: lotes.data,
        });
      } catch (error) {
        console.log(error);
      } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
      }
    };
  };