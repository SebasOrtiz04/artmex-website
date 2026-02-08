import axios from "axios";
import { actionTypes } from "../../constants/action-types";

export const ResetCreateBoxStatus = (loading = false, status = -1) => dispatch => {
  dispatch({ type: actionTypes.CREATE_BOX_STATUS, payload: { status, loading } });
}

export const CreateBox = box => async dispatch => {
  dispatch(ResetCreateBoxStatus(true));
  try {

    const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
    const config = { headers: { Authorization: `Bearer ${token}` } }
    const respuesta = await axios.post('/box/create', box, config);

    const { data, status } = respuesta;

    if (status === 201)
      dispatch({
        type: actionTypes.CREATE_BOX,
        payload: data
      });

  } catch (error) {
    console.log(error.message);
    dispatch(ResetCreateBoxStatus(false, 500));
  }
};

export const ResetGetAllBoxesStatus = (loading = false, status = -1) => dispatch => {
  dispatch({ type: actionTypes.GET_ALL_BOXES_STATUS, payload: { status, loading } });
}

export const getAllBoxes = filtro => async dispatch => {
  dispatch(ResetGetAllBoxesStatus(true));
  try {
    const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
    const config = {
      headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
    };
    const boxes = await axios.post(`/box/all`, filtro, config);// Enviar la configuración con el header que incluye el token
    return dispatch({
      type: actionTypes.GET_ALL_BOXES,
      payload: boxes.data,
    });
  } catch (error) {
    console.log(error.message);
    dispatch(ResetGetAllBoxesStatus(false, 500));
  }
};

export const findBoxes = (filtro) => {
  return async (dispatch) => {
    dispatch({ type: actionTypes.SET_LOADING, payload: true });
    try {
      const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
      const config = {
        headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
      };
      const boxes = await axios.post(`/box/all`, filtro, config); // Enviar la configuración con el header que incluye el token

      return dispatch({
        type: actionTypes.GET_FILTER_BOXES,
        payload: boxes.data.data,
      });
    } finally {
      dispatch({ type: actionTypes.SET_LOADING, payload: false });
    }
  };
};

export const filterBoxes = (filtro) => async (dispatch) => {
  dispatch({ type: actionTypes.SET_LOADING, payload: true });
  try {
    const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
    const config = {
      headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
    };
    const boxes = await axios.post(`/box/all`, filtro, config); // Enviar la configuración con el header que incluye el token

    return dispatch({
      type: actionTypes.FILTER_BOXES,
      payload: boxes.data,
    });
  } finally {
    dispatch({ type: actionTypes.SET_LOADING, payload: false });
  }
};

export const ResetGetBuxByUidStatus = (loading = false, status = -1) => dispatch => {
  dispatch({ type: actionTypes.GET_BOX_BY_UID_STATUS, payload: { status, loading } });
}

export const GetBoxByUid = uid => async dispatch => {
  dispatch(ResetGetBuxByUidStatus(true));
  try {
    const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
    const config = {
      headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
    };
    const { data, status } = await axios.get(`/box/report-box/${uid}`, config); // Enviar la configuración con el header que incluye el token

    if (status !== 200)
      throw new Error("Error al obtener la caja por UID");

    return dispatch({
      type: actionTypes.GET_BOX_BY_UID,
      payload: data,
    });
  } catch (error) {
    console.log(error.message);
    dispatch(ResetGetBuxByUidStatus(false, 500));
  }
};