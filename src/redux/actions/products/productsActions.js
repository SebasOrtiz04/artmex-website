import axios from "axios";
import { actionTypes } from "../../constants/action-types";


export const createProduct = product => async dispatch => {
    try {
      dispatch({ type: actionTypes.SET_LOADING, payload: true });

      const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data; boundary=<calculated when request is sent>'
        }
      };
      const respuesta = await axios.post('/product/create', product, config);
      dispatch({ type: actionTypes.SET_STATUS, payload: respuesta.status });
      dispatch({
        type: actionTypes.CREATE_PRODUCT,
        payload: respuesta.data
      });
    } catch (error) {
      if (error.response) {
        // Error de respuesta del servidor (estatus 4xx, 5xx)
        dispatch({ type: actionTypes.SET_STATUS, payload: error.response.status });
      } else if (error.request) {
        // No se recibió respuesta del servidor
        dispatch({ type: actionTypes.SET_STATUS, payload: 500 });
      } else {
        // Error en la solicitud o procesamiento del cliente
        dispatch({ type: actionTypes.SET_STATUS, payload: 400 });
      }
    } finally {
      dispatch({ type: actionTypes.SET_LOADING, payload: false });
    }
  };

  export const ResetGetAllProductsStatus = (loading = false, status = -1)  => dispatch => {
    dispatch({ type: actionTypes.GET_ALL_PRODUCTS_STATUS, payload: {status,loading}});
  }


  export const getAllProducts = filtro => async dispatch => {
    dispatch(ResetGetAllProductsStatus(true));
    try {
      
      const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
      const config = {
        headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
      };
      const products = await axios.post("/product/all",filtro || {}, config); // Enviar la configuración con el header que incluye el token
      return dispatch({
        type: actionTypes.GET_ALL_PRODUCTS,
        payload: products.data,
      });
    }catch (error) {
      console.log(error.message)
      dispatch(ResetGetAllProductsStatus(false,500));  
    }
  };

  export const ResetGetNameListProductsStatus = (loading = false, status = -1)  => dispatch => {
    dispatch({ type: actionTypes.GET_NAMELIST_PRODUCTS_STATUS, payload: {status,loading}});
  }

  export const GetNameListProducts = () => async dispatch => {
    dispatch(ResetGetNameListProductsStatus(true));
    try {
      
      const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
      const config = {
        headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
      };
      const products = await axios.get("/product/namelist", config); // Enviar la configuración con el header que incluye el token
      return dispatch({
        type: actionTypes.GET_NAMELIST_PRODUCTS,
        payload: products.data,
      });
    } catch (error) {
      console.log(error.message)
      dispatch(ResetGetNameListProductsStatus(false,500));
    } 
  };

  export const ResetGetFreeProductsStatus = (loading = false, status = -1)  => dispatch => {
    dispatch({ type: actionTypes.GET_FREE_PRODUCTS_STATUS, payload: {status,loading}});
  }

  export const ResetGetFreeProducts = ()  => dispatch => {
    dispatch({ type: actionTypes.GET_FREE_PRODUCTS, payload: null});
  }

  export const GetFreeProducts = productId => async dispatch => {
    dispatch(ResetGetFreeProductsStatus(true));
    try {
      
      const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
      const config = { headers: { Authorization: `Bearer ${token}` }};
      const products = await axios.get(`/product/${productId}/onlyunitary`, config); // Enviar la configuración con el header que incluye el token
      const {data,status} = products;

      if(status === 200)
        return dispatch({
          type: actionTypes.GET_FREE_PRODUCTS,
          payload: data,
        });

    }catch (error) {
      console.log(error.message)
      dispatch(ResetGetFreeProductsStatus(false,500));  
    }
  };

  export const modifyProduct = ({id,product}) => {
    return async (dispatch) => {
      try {
        dispatch({ type: actionTypes.SET_LOADING, payload: true });
  
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data; boundary=<calculated when request is sent>'
          }
        };
        const respuesta = await axios.post(`/product/modify/${id}`, product, config);
        dispatch({ type: actionTypes.SET_STATUS, payload: respuesta.status });
        dispatch({
          type: actionTypes.MODIFY_PRODUCTS,
          payload: respuesta.data
        });
      } catch (error) {
        if (error.response) {
          // Error de respuesta del servidor (estatus 4xx, 5xx)
          dispatch({ type: actionTypes.SET_STATUS, payload: error.response.status });
        } else if (error.request) {
          // No se recibió respuesta del servidor
          dispatch({ type: actionTypes.SET_STATUS, payload: 500 });
        } else {
          // Error en la solicitud o procesamiento del cliente
          dispatch({ type: actionTypes.SET_STATUS, payload: 400 });
        }
      } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
      }
    };
  };