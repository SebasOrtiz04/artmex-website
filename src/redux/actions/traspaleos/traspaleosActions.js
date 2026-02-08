import axios from "axios"
import { actionTypes } from "../../constants/action-types"

export const createTraspaleoInterno = (traspaleo) => {

    return async (dispatch) => {
      try {
        dispatch({ type: actionTypes.SET_LOADING, payload: true });
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        const respuesta = await axios.post('/traspaleo/charge', traspaleo,config);

        dispatch({ type: actionTypes.SET_STATUS, payload: respuesta.status });
        
        dispatch({
          type: actionTypes.CREATE_TRASPALEO_INTERNO,
          payload: respuesta.data           
          },
        );
       
      } catch (error) {
        console.error(error);
        dispatch({ type: actionTypes.SET_STATUS, payload: 400 });
         } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
      }
    };
  };

export const getAllTraspaleos = (filter) => {
    
  
    return async (dispatch) => {
      try {
        dispatch({ type: actionTypes.SET_LOADING, payload: true });
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        
        const respuesta = await axios.post('/traspaleo/all', filter,config);
        if (respuesta.status >= 200 && respuesta.status <= 299) {
          dispatch({ type: actionTypes.SET_STATUS, payload: respuesta.status });
        }
        
        dispatch({
          type: actionTypes.GET_ALL_TRASPALEOS,
          payload: respuesta.data          
          },
        );
       
      } catch (error) {
        console.error(error);
        dispatch({ type: actionTypes.SET_STATUS, payload: 400 });
         } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
      }
    };
  };

export const getAllTransits = (filter) => {
      
    return async (dispatch) => {
      try {
        dispatch({ type: actionTypes.SET_LOADING, payload: true });
        dispatch({ type: actionTypes.SET_LOADING_TRANSITS, payload: true });
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        
        const respuesta = await axios.post('/traspaleo/charges/all', filter,config);
        if (respuesta.status >= 200 && respuesta.status <= 299) {
          dispatch({ type: actionTypes.SET_STATUS, payload: respuesta.status });
        }        
        
        dispatch({
          type: actionTypes.GET_ALL_TRANSITS,
          payload: respuesta.data          
          },
        );
       
      } catch (error) {
        console.error(error);
        dispatch({ type: actionTypes.SET_STATUS, payload: 400 });
         } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
        dispatch({ type: actionTypes.SET_LOADING_TRANSITS, payload: false });
      }
    };
  };

export const setExportCost = (cost) => {
    
    return async (dispatch) => {
      try {
        dispatch({ type: actionTypes.SET_LOADING, payload: true });
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        
        const respuesta = await axios.post('/exports/create', cost,config);
        if (respuesta.status >= 200 && respuesta.status <= 299) {
          dispatch({ type: actionTypes.SET_STATUS, payload: respuesta.status });
        }        
        
        dispatch({
          type: actionTypes.SET_EXPORT_COST,
          payload: respuesta.data          
          },
        );
       
      } catch (error) {
        dispatch({ type: actionTypes.SET_STATUS, payload: 400 });
        dispatch({
          type: actionTypes.SET_EXPORT_COST,
          payload: error       
          },
        );
         } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
      }
    };
  };

export const createDescarga = (descarga) => {
  
    return async (dispatch) => {
      try {
        dispatch({ type: actionTypes.SET_LOADING, payload: true });
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        
        const respuesta = await axios.post('/traspaleo/uncharge', descarga,config);
        if (respuesta.status >= 200 && respuesta.status <= 299) {
          dispatch({ type: actionTypes.SET_STATUS, payload: respuesta.status });
        }        
        
        dispatch({
          type: actionTypes.CREATE_DESCARGA,
          payload: respuesta.data          
          },
        );
       
      } catch (error) {
        dispatch({ type: actionTypes.SET_STATUS, payload: 400 });
        dispatch({
          type: actionTypes.CREATE_DESCARGA,
          payload: error       
          },
        );
         } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
      }
    };
  };

export const getAllDescargas = (filtro) => {
  
  console.log(filtro);
      return async (dispatch) => {
      try {
        dispatch({ type: actionTypes.SET_LOADING, payload: true });
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        
        const respuesta = await axios.post('/traspaleo/uncharge/all', filtro,config);

        console.log(respuesta.data  )
        if (respuesta.status >= 200 && respuesta.status <= 299) {
          dispatch({ type: actionTypes.SET_STATUS, payload: respuesta.status });
        }        
        
        dispatch({
          type: actionTypes.GET_ALL_DESCARGAS,
          payload: respuesta.data          
          },
        );
       
      } catch (error) {
        console.error(error);
        dispatch({ type: actionTypes.SET_STATUS, payload: 400 });
         } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
      }
    };
  };

  