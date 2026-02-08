import axios from "axios";
import { actionTypes } from "../../constants/action-types";


export const ResetFindScanBoxStatus = (loading = false, status = -1)  => dispatch => {
  dispatch({ type: actionTypes.FIND_SCAN_BOX_STATUS, payload: {status,loading}});
}

export const ResetFindScanBox = () => dispatch => {
  dispatch({ type: actionTypes.FIND_SCAN_BOX, payload: "" });
}

export const FindScanBox = () => async dispatch => {

    dispatch(ResetFindScanBoxStatus(true));
      try {
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {headers: { Authorization: `Bearer ${token}` }};

        const respuesta = await axios.get('/printer/findscan',config);
        const {status,data} = respuesta;

        if(status === 202 || status === 204)
          dispatch({type: actionTypes.FIND_SCAN_BOX,payload: {status,data}},
        );
       
      } catch (error) {
        console.log(error)
        dispatch(ResetFindScanBoxStatus(false,500));
      }
};

export const findScanTar = () => {
    return async (dispatch) => {
      try {
        dispatch({ type: actionTypes.SET_LOADING, payload: true });
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        const respuesta = await axios.get('/printer/findscantarima',config);

        dispatch({ type: actionTypes.SET_STATUS, payload: respuesta.status });

        dispatch({
          type: actionTypes.FIND_SCAN_TAR,
          payload: respuesta.data
                    
          },
        );
       
      } catch (error) {
        console.log(error.message);
        dispatch({ type: actionTypes.SET_STATUS, payload: 400 });
         } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
      }
    };
  };

export const ResetSetScanBoxStatus = (loading = false, status = -1)  => dispatch => {
  dispatch({ type: actionTypes.SET_SCAN_BOX_STATUS, payload: {status,loading}});
}

export const SetScanBox = box => async (dispatch) => {
  dispatch(ResetSetScanBoxStatus(true));
  try {
      const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
      const config = {headers: { Authorization: `Bearer ${token}` }};
      const respuesta = await axios.post('/printer/donescan',box,config);
      const {status,data} = respuesta;
      
      if(status === 200)
        dispatch({type: actionTypes.SET_SCAN_BOX,payload: data});
     
  } catch (error) {
    console.log(error.message);
    dispatch(ResetSetScanBoxStatus(false,500));
  } 
};


export const setScanTar = (box) => {
    return async (dispatch) => {
      try {
        dispatch({ type: actionTypes.SET_LOADING, payload: true });
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        const respuesta = await axios.post('/printer/donescantarima',box,config);

        dispatch({ type: actionTypes.SET_STATUS, payload: respuesta.status });
        
        dispatch({
          type: actionTypes.SET_SCAN_TAR,
          payload: respuesta.data           
          },
        );
       
      } catch (error) {
        console.log(error.message)
        dispatch({ type: actionTypes.SET_STATUS, payload: 400 });
         } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
      }
    };
  };

export const createReimpresion = (obj) => {
    return async (dispatch) => {
      try {
        dispatch({ type: actionTypes.SET_LOADING, payload: true });
        const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
        const config = {
          headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
        };
        const respuesta = await axios.post('/printer/reimpression',obj,config);

        dispatch({ type: actionTypes.SET_STATUS, payload: respuesta.status });
        
        dispatch({
          type: actionTypes.CREATE_REIMPRESION,
          payload: respuesta.data           
          },
        );
       
      } catch (error) {
        console.log(error.message)
        dispatch({ type: actionTypes.SET_STATUS, payload: 400 });
         } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
      }
    };
  };