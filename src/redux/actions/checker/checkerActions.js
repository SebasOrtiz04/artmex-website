import axios from "axios";
import { actionTypes } from "../../constants/action-types";

export const getAllChecks = (newUser) => {
  console.log(newUser);
  return async (dispatch) => {
    dispatch({ type: actionTypes.SET_LOADING, payload: true });
    try {
      const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
      const config = {
        headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
      };
      const user = await axios.post(`/check/all`, newUser, config); // Enviar la configuración con el header que incluye el token
      return dispatch({
        type: actionTypes.GET_ALL_CHECKS,
        payload: user.data,
      });
    } catch (error) {
      console.log(error);
    } finally {
      dispatch({ type: actionTypes.SET_LOADING, payload: false });
    }
  };
};

export const checkIn = ({ id, newCheck }) => {
  console.log(newCheck)
  return async (dispatch) => {
    dispatch({ type: actionTypes.SET_LOADING, payload: true });
    try {
      const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
      const config = {
        headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
      };
      const check = await axios.post(`/check/entry/${id}`, newCheck, config); // Enviar la configuración con el header que incluye el token

      console.log(check)
      return dispatch({
        type: actionTypes.CHECK_IN,
        payload: check.data,
      });
    } catch (error) {
      console.log(error);
    } finally {
      dispatch({ type: actionTypes.SET_LOADING, payload: false });
    }
  };
};

export const checkOutLunch = ({ id, newCheck }) => {
  console.log(newCheck)
  return async (dispatch) => {
    dispatch({ type: actionTypes.SET_LOADING, payload: true });
    try {
      const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
      const config = {
        headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
      };
      const check = await axios.post(`/check/exitmeal/${id}`, newCheck, config); // Enviar la configuración con el header que incluye el token

      console.log(check)
      return dispatch({
        type: actionTypes.CHECK_OUT_LUNCH,
        payload: check.data,
      });
    } catch (error) {
      console.log(error);
    } finally {
      dispatch({ type: actionTypes.SET_LOADING, payload: false });
    }
  };
};

export const checkInLunch = ({ id, newCheck }) => {
  console.log(newCheck)
  return async (dispatch) => {
    dispatch({ type: actionTypes.SET_LOADING, payload: true });
    try {
      const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
      const config = {
        headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
      };
      const check = await axios.post(`/check/entrymeal/${id}`, newCheck, config); // Enviar la configuración con el header que incluye el token

      console.log(check)
      return dispatch({
        type: actionTypes.CHECK_IN_LUNCH,
        payload: check.data,
      });
    } catch (error) {
      console.log(error);
    } finally {
      dispatch({ type: actionTypes.SET_LOADING, payload: false });
    }
  };
};

export const CheckOut = ({ id, newCheck }) => {
  console.log(newCheck)
  return async (dispatch) => {
    dispatch({ type: actionTypes.SET_LOADING, payload: true });
    try {
      const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
      const config = {
        headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
      };
      const check = await axios.post(`/check/exit/${id}`, newCheck, config); // Enviar la configuración con el header que incluye el token

      console.log(check)
      return dispatch({
        type: actionTypes.CHECK_OUT,
        payload: check.data,
      });
    } catch (error) {
      console.log(error);
    } finally {
      dispatch({ type: actionTypes.SET_LOADING, payload: false });
    }
  };
};

export const getSecretWord = () => {

  return async (dispatch) => {
    dispatch({ type: actionTypes.SET_LOADING, payload: true });
    try {
      const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
      const config = {
        headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
      };
      const check = await axios.post(`/check/getword`, {}, config); // Enviar la configuración con el header que incluye el token

      console.log(check)
      return dispatch({
        type: actionTypes.GET_SECRET_WORD,
        payload: check.data,
      });
    } catch (error) {
      console.log(error);
    } finally {
      dispatch({ type: actionTypes.SET_LOADING, payload: false });
    }
  };
};

export const setSecretWord = (word) => {

  return async (dispatch) => {
    dispatch({ type: actionTypes.SET_LOADING, payload: true });
    try {
      const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
      const config = {
        headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
      };
      const check = await axios.post(`/check/word`, word, config); // Enviar la configuración con el header que incluye el token
      return dispatch({
        type: actionTypes.SET_SECRET_WORD,
        payload: check.data,
      });
    } catch (error) {
      console.log(error);
    } finally {
      dispatch({ type: actionTypes.SET_LOADING, payload: false });
    }
  };
};
