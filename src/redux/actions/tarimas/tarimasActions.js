import axios from "axios"
import { actionTypes } from "../../constants/action-types"

export const createTarima = (tarima) => {
    return async (dispatch) => {
      try {
        dispatch({ type: actionTypes.SET_LOADING, payload: true });
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        const respuesta = await axios.post('/tarima/create', tarima,config);
        dispatch({ type: actionTypes.SET_STATUS, payload: respuesta.status });
        
        dispatch({
          type: actionTypes.CREATE_TARIMA,
          payload: respuesta.data           
          },
        );
       
      } catch (error) {
        console.log(error);
        dispatch({ type: actionTypes.SET_STATUS, payload: 400 });
         } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
      }
    };
  };

  export const getAllTarimas = () => {
    return async (dispatch) => {
      dispatch({ type: actionTypes.SET_LOADING, payload: true });
      try {
        
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        const tarimas = await axios.post("/tarima/all",{}, config); // Enviar la configuración con el header que incluye el token
        return dispatch({
          type: actionTypes.GET_ALL_TARIMAS,
          payload: tarimas.data,
        });
      } catch (error) {
        console.log(error);
      } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
      }
    };
  };

  export const filterTarimas = (filtro) => {
    
    return async (dispatch) => {
      dispatch({ type: actionTypes.SET_LOADING, payload: true });
      try {
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        
        
        const tarimas = await axios.post(`/tarima/all`,filtro, config); // Enviar la configuración con el header que incluye el token
        
        return dispatch({
          type: actionTypes.FILTER_TARIMAS,
          payload: tarimas.data,
        });
      } catch (error) {
        console.log(error);
      } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
      }
    };
  };

  export const findTarima = (id) => {
    
    return async (dispatch) => {
      dispatch({ type: actionTypes.SET_LOADING, payload: true });
      try {
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        const tarima = await axios.get(`/tarima/${id}`, config); // Enviar la configuración con el header que incluye el token
        return dispatch({
          type: actionTypes.FIND_TARIMA,
          payload: tarima.data,
        });
      } catch (error) {
        console.log(error);
      } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
      }
    };
  };

  export const clearTarima = () => {
    
    return async (dispatch) => {
      dispatch({ type: actionTypes.SET_LOADING, payload: true });
      try {

        return dispatch({
          type: actionTypes.FIND_TARIMA,
          payload: {},
        });
      } catch (error) {
        console.log(error);
      } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
      }
    };
  };


  export const uncreateTarima = (tarima) => {
    return async (dispatch) => {
      dispatch({ type: actionTypes.SET_LOADING, payload: true });
      try {
        const token = localStorage.getItem("token");
        const config = {
          headers: { Authorization: `Bearer ${token}` },
        };
  
        const response = await axios.post(`/tarima/uncreate`, tarima, config);
  
        dispatch({
          type: actionTypes.UNCREATE_TARIMA,
          payload: response.data,
        });
  
        dispatch({ type: actionTypes.SET_STATUS, payload: 200 });
      } catch (error) {
        console.log(error);
        dispatch({ type: actionTypes.SET_STATUS, payload: 400 });
      } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
      }
    };
  };

  export const ResetGetTarimaReportStatrus = (loading = false, status = -1) => dispatch => {
    dispatch({ type: actionTypes.GET_TARIMA_REPORT_STATUS, payload: {loading, status} });
  }

  export const GetTarimaReport = tarimaId => async (dispatch) => {
      dispatch(ResetGetTarimaReportStatrus(true));
      try {
        const token = localStorage.getItem("token");
        const config = {headers: { Authorization: `Bearer ${token}` },responseType: 'blob'}; // Agregar el token en el header y especificar que la respuesta será un blob
        const response = await axios.get(`/tarima/reportPDF?idTarima=${tarimaId}`, config);
        const {data, status} = response;

        if(status === 200)
        dispatch({
          type: actionTypes.GET_TARIMA_REPORT,
          payload: data,
        });
        
        const url = window.URL.createObjectURL(new Blob([data]));
        const link = document.createElement('a');
        link.href = url;
        const now = new Date();
        const isoString = now.toISOString().slice(0,16).replace('T', '_').replace(':', '-');
        link.setAttribute('download', `TAR${tarimaId}-${isoString}.pdf`); // Nombre del archivo a descargar
        document.body.appendChild(link);
        link.click();
  
      } catch (error) {
        console.log(error);
        dispatch(ResetGetTarimaReportStatrus(false, 500));
      }
};
