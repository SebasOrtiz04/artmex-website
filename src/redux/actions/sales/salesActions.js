import axios from "axios"
import { actionTypes } from "../../constants/action-types"

export const createSale = (sale) => {

  console.log(sale)
    return async (dispatch) => {
      try {
        dispatch({ type: actionTypes.SET_LOADING, payload: true });
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        const respuesta = await axios.post('/sale/create', sale,config);
        console.log(respuesta.data)
        if (respuesta.status >= 200 && respuesta.status <= 299) {
        }
        dispatch({ type: actionTypes.SET_STATUS, payload: respuesta.status });
        
        dispatch({
          type: actionTypes.CREATE_SALE,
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

  
export const allSales = (filter) => {

  return async (dispatch) => {
    try {
      dispatch({ type: actionTypes.SET_LOADING, payload: true });
      dispatch({ type: actionTypes.SET_LOADING_SALE, payload: true });
      const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
      const config = {
        headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
      };
      const respuesta = await axios.post('/sale/all', filter,config);
      if (respuesta.status >= 200 && respuesta.status <= 299) {
      }
      dispatch({ type: actionTypes.SET_STATUS, payload: respuesta.status });
      
      dispatch({
        type: actionTypes.GET_ALL_SALES,
        payload: respuesta.data           
        },
      );
     
    } catch (error) {
      dispatch({ type: actionTypes.SET_STATUS, payload: 400 });
       } finally {
      dispatch({ type: actionTypes.SET_LOADING, payload: false });
      dispatch({ type: actionTypes.SET_LOADING_SALE, payload: false });
    }
  };
};
  
export const sendMail = (filter) => {

  return async (dispatch) => {
    try {
      dispatch({ type: actionTypes.SET_LOADING, payload: true });
      const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
      const config = {
        headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
      };
      const respuesta = await axios.post('sale/email/ticket/58mm', filter,config);
      if (respuesta.status >= 200 && respuesta.status <= 299) {
      }
      dispatch({ type: actionTypes.SET_STATUS, payload: respuesta.status });
     
    } catch (error) {
      dispatch({ type: actionTypes.SET_STATUS, payload: 400 });
       } finally {
      dispatch({ type: actionTypes.SET_LOADING, payload: false });
    }
  };
};

export const getAllSales = (filter) => {

  console.log(filter)
    return async (dispatch) => {
      try {
        dispatch({ type: actionTypes.SET_LOADING, payload: true });
        const token = localStorage.getpItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        const respuesta = await axios.post('/sale/all', filter,config);
        console.log(respuesta.data)
        if (respuesta.status >= 200 && respuesta.status <= 299) {
        }
        dispatch({ type: actionTypes.SET_STATUS, payload: respuesta.status });
        
        dispatch({
          type: actionTypes.GET_ALL_SALES,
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