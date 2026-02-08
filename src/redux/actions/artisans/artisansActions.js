import axios from "axios"
import { actionTypes } from "../../constants/action-types"

export const createArtisan = (artisan) => {

    return async (dispatch) => {
      try {
        dispatch({ type: actionTypes.SET_LOADING, payload: true });
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        const respuesta = await axios.post('/artisan/create', artisan,config);
        if (respuesta.status >= 200 && respuesta.status <= 299) {
        }
        dispatch({ type: actionTypes.SET_STATUS, payload: respuesta.status });
        
        dispatch({
          type: actionTypes.CREATE_ARTISAN,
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

  export const getAllArtisans = () => {
    return async (dispatch) => {
      dispatch({ type: actionTypes.SET_LOADING, payload: true });
      try {
        
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        const artisans = await axios.post("/artisan/all",{}, config); // Enviar la configuración con el header que incluye el token
        return dispatch({
          type: actionTypes.GET_ALL_ARTISANS,
          payload: artisans.data,
        });
      } catch (error) {
      } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
      }
    };
  };

  export const filterArtisans = (filtro) => {
    
    return async (dispatch) => {
      dispatch({ type: actionTypes.SET_LOADING, payload: true });
      try {
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        const artisans = await axios.post(`/artisan/all`,filtro, config); // Enviar la configuración con el header que incluye el token
       
        return dispatch({
          type: actionTypes.FILTER_ARTISANS,
          payload: artisans.data,
        });
      } catch (error) {
        
      } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
      }
    };
  };

  export const deleteArtisan = (id) => {
    
    return async (dispatch) => {
      dispatch({ type: actionTypes.SET_LOADING, payload: true });
      try {
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        const artisan = await axios.post(`/artisan/delete`,{"artisantId":id},config); // Enviar la configuración con el header que incluye el token
       
        return dispatch({
          type: actionTypes.DELETE_ARTISAN,
          payload: artisan.data,
        });
      } catch (error) {
      } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
      }
    };
  };

  export const modifyArtisan = ({id,newArtisan}) => {
    
    return async (dispatch) => {
      dispatch({ type: actionTypes.SET_LOADING, payload: true });
      try {
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        const artisan = await axios.post(`/artisan/modify/${id}`,newArtisan, config); // Enviar la configuración con el header que incluye el token
       
        return dispatch({
          type: actionTypes.MODIFY_ARTISAN,
          payload: artisan.data,
        });
      } catch (error) {
      } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
      }
    };
  };
