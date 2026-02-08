import axios from "axios"
import { actionTypes } from "../../constants/action-types"

export const createReturn = (devolucion) => {
    return async (dispatch) => {
      try {
        dispatch({ type: actionTypes.SET_LOADING, payload: true });
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        const respuesta = await axios.post('/return/create', devolucion,config);
        if (respuesta.status >= 200 && respuesta.status <= 299) {
        }
        dispatch({ type: actionTypes.SET_STATUS, payload: respuesta.status });
        
        dispatch({
          type: actionTypes.CREATE_RETURN,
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

  export const getAllReturns = () => {
    return async (dispatch) => {
      dispatch({ type: actionTypes.SET_LOADING, payload: true });
      try {
        
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        const returns = await axios.post("/return/all",{}, config); // Enviar la configuración con el header que incluye el token
        return dispatch({
          type: actionTypes.GET_ALL_RETURNS,
          payload: returns.data,
        });
      } catch (error) {
        console.log(error);
      } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
      }
    };
  };

  export const filterReturns = (filtro) => {
    
    return async (dispatch) => {
      dispatch({ type: actionTypes.SET_LOADING, payload: true });
      try {
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        console.log(filtro)
        const returns = await axios.post(`/return/all`,filtro, config); // Enviar la configuración con el header que incluye el token
        console.log(returns.data)
        return dispatch({
          type: actionTypes.FILTER_RETURNS,
          payload: returns.data,
        });
      } catch (error) {
        console.log(error);
      } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
      }
    };
  };