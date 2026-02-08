import axios from "axios"
import { actionTypes } from "../../constants/action-types"

export const setWeigh = (name) => {
    return async (dispatch) => {
      try {
        dispatch({ type: actionTypes.SET_LOADING, payload: true });
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        const respuesta = await axios.post('/weigther/set', name,config);
        if (respuesta.status >= 200 && respuesta.status <= 299) {
        }
        dispatch({ type: actionTypes.SET_STATUS, payload: respuesta.status });
        
        dispatch({
          type: actionTypes.SET_WEIGH,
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

export const emptyWeigh = () => {
    return async (dispatch) => {
      try {
        dispatch({ type: actionTypes.SET_LOADING, payload: true });
        
        dispatch({
          type: actionTypes.SET_WEIGH,
          payload: {}           
          },
        );
       
      } catch (error) {
        dispatch({ type: actionTypes.SET_STATUS, payload: 400 });
         } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
      }
    };
  };

  export const getWeigh = (name) => {
    return async (dispatch) => {
      try {
        dispatch({ type: actionTypes.SET_LOADING, payload: true });
        const respuesta = await axios.post('/weigther/get', name);
        if (respuesta.status >= 200 && respuesta.status <= 299) {
        }
        dispatch({ type: actionTypes.SET_STATUS, payload: respuesta.status });
        
        dispatch({
          type: actionTypes.GET_WEIGH,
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

  export const resetWeigh = (name) => {
    return async (dispatch) => {
      try {
        dispatch({ type: actionTypes.SET_LOADING, payload: true });
        const respuesta = await axios.post('/weigther/reset', name);
        if (respuesta.status >= 200 && respuesta.status <= 299) {
        }
        dispatch({ type: actionTypes.SET_STATUS, payload: respuesta.status });
        
        dispatch({
          type: actionTypes.RESET_WEIGH,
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