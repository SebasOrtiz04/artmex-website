import axios from "axios";
import { actionTypes } from "../../constants/action-types";

export const getAllUsers = () => {
  return async (dispatch) => {
    dispatch({ type: actionTypes.SET_LOADING, payload: true });
    try {

      const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
      const config = {
        headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
      };
      const users = await axios.get("user/all", config); // Enviar la configuración con el header que incluye el token
      return dispatch({
        type: actionTypes.GET_ALL_USERS,
        payload: users.data,
      });
    } catch (error) {
      console.log(error);
    } finally {
      dispatch({ type: actionTypes.SET_LOADING, payload: false });
    }
  };
};

export const ResetGetAuthUserStatus = (loading = false, status = -1) => async dispatch => {
  dispatch({ type: actionTypes.GET_AUTH_USER_STATUS, payload: { loading, status } });
}

export const GetAuthUser = () => async dispatch => {
  dispatch(ResetGetAuthUserStatus(true, -1));
  try {
    const token = localStorage.getItem("token"); // Obtener el token desde el localStorage

    console.log(token)
    const config = {
      headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
    };
    const user = await axios.get(`/user/self-auth`, config);

    return dispatch({
      type: actionTypes.GET_AUTH_USER,
      payload: user.data
    })
  } catch (error) {
    console.log(error)
    dispatch(ResetGetAuthUserStatus(false, 500));
  }
}

export const getUserBydId = (id) => {
  return async (dispatch) => {
    try {
      const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
      const config = {
        headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
      };
      const user = await axios.get(`/user/search/${id}`, config)

      return dispatch({
        type: actionTypes.GET_USER_BY_ID,
        payload: user.data
      })
    } catch (error) {
      console.log(error)
    }
  }
}

export const createUser = (user) => {
  return async (dispatch) => {
    try {
      dispatch({ type: actionTypes.SET_LOADING, payload: true });
      const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
      const config = {
        headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
      };
      const respuesta = await axios.post('/user/register', user, config);

      dispatch({ type: actionTypes.SET_STATUS, payload: respuesta.status });

      dispatch({
        type: actionTypes.CREATE_USER,
        payload: respuesta.data
      },
      );

    } catch (error) {
      console.log(error)
      dispatch({ type: actionTypes.SET_STATUS, payload: 400 });
    } finally {
      dispatch({ type: actionTypes.SET_LOADING, payload: false });
    }
  };
};

export const SetLoginStatus = (loading = false, status = -1) => async dispatch => {
  dispatch({ type: actionTypes.LOGIN_USER_STATUS, payload: { loading, status } });
}

export const logIn = (credenciales) => {
  return async (dispatch) => {
    dispatch({ type: actionTypes.SET_LOADING, payload: true });
    dispatch(SetLoginStatus(true, -1));
    try {
      const respuesta = await axios.post('/user/login', credenciales);
      const { data: { token, id } } = respuesta;
      localStorage.setItem('userId', id);
      localStorage.setItem('token', token);

      dispatch({ type: actionTypes.SET_STATUS, payload: respuesta.status });
      dispatch({ type: actionTypes.SET_TOKEN, payload: token });
      dispatch({ type: actionTypes.LOGIN_USER, payload: respuesta.data });
      dispatch(SetLoginStatus(false, 200));

    } catch (error) {
      console.log(error)
      dispatch({ type: actionTypes.SET_STATUS, payload: 400 });
      dispatch(SetLoginStatus(false, 500));
    } finally {
      dispatch({ type: actionTypes.SET_LOADING, payload: false });
    }
  };
};

export const logOut = () => {
  return async (dispatch) => {
    try {
      dispatch({ type: actionTypes.SET_LOADING, payload: true });
      dispatch({
        type: actionTypes.LOG_OUT,
        payload: {}
      },
      );
      dispatch({
        type: actionTypes.SET_TOKEN,
        payload: ""
      },
      );
      dispatch({ type: actionTypes.SET_STATUS, payload: "Cierre de sesion exitoso" });

    } catch (error) {
      console.log(error)
      dispatch({ type: actionTypes.SET_STATUS, payload: 'Error cerrando sesion' });
    } finally {
      dispatch({ type: actionTypes.SET_LOADING, payload: false });
    }
  };
};


export const filterUsers = (filtro) => {

  return async (dispatch) => {
    dispatch({ type: actionTypes.SET_LOADING, payload: true });
    try {
      const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
      const config = {
        headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
      };
      const users = await axios.post(`/user/filter`, filtro, config); // Enviar la configuración con el header que incluye el token

      return dispatch({
        type: actionTypes.FILTER_USERS,
        payload: users.data,
      });
    } catch (error) {
      console.log(error);
    } finally {
      dispatch({ type: actionTypes.SET_LOADING, payload: false });
    }
  };
};

export const deleteUser = (id) => {

  return async (dispatch) => {
    dispatch({ type: actionTypes.SET_LOADING, payload: true });
    try {
      const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
      const config = {
        data: { state: false },
        headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
      };
      const user = await axios.delete(`/user/delete/${id}`, config); // Enviar la configuración con el header que incluye el token

      console.log(user.data)
      return dispatch({
        type: actionTypes.DELETE_USER,
        payload: user.data,
      });
    } catch (error) {
      console.log(error);
    } finally {
      dispatch({ type: actionTypes.SET_LOADING, payload: false });
    }
  };
};

export const updatePermisos = ({ id, permisos }) => {

  return async (dispatch) => {
    dispatch({ type: actionTypes.SET_LOADING, payload: true });
    try {
      const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
      const config = {
        headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
      };
      const user = await axios.post(`/user/updpermission/${id}`, permisos, config); // Enviar la configuración con el header que incluye el token

      console.log(user.data)
      return dispatch({
        type: actionTypes.UPDATE_PERMISSIONS,
        payload: user.data,
      });
    } catch (error) {
      console.log(error);
    } finally {
      dispatch({ type: actionTypes.SET_LOADING, payload: false });
    }
  };
};

export const modifyUser = ({ id, newUser }) => {

  return async (dispatch) => {
    dispatch({ type: actionTypes.SET_LOADING, payload: true });
    try {
      const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
      const config = {
        headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
      };
      const user = await axios.post(`/user/update/${id}`, newUser, config); // Enviar la configuración con el header que incluye el token

      console.log(user.data)
      return dispatch({
        type: actionTypes.MODIFY_USER,
        payload: user.data,
      });
    } catch (error) {
      console.log(error);
    } finally {
      dispatch({ type: actionTypes.SET_LOADING, payload: false });
    }
  };
};

export const ResetSetWorkScheduleStatus = (loading = false, status = -1) => async dispatch => {
  dispatch({ type: actionTypes.SET_WORK_SCHEDULE_STATUS, payload: { loading, status } });
}

export const ResetSetWorkSchedule = () => async dispatch => {
  dispatch({ type: actionTypes.SET_WORK_SCHEDULE, payload: null });
}

export const SetWorkSchedule = (userId, workSchedule) => async dispatch => {
  dispatch(ResetSetWorkScheduleStatus(true, -1));

  try {
    const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
    const config = {
      headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
    };
    const user = await axios.post(`/user/${userId}/work-schedule`, workSchedule, config);

    const { status, data } = user;

    if (status === 200) {
      dispatch({
        type: actionTypes.SET_WORK_SCHEDULE,
        payload: data,
      });
    }

  } catch (error) {
    console.log(error);
    dispatch(ResetSetWorkScheduleStatus(false, 500));
  }
};

export const ResetSetLunchHourStatus = (loading = false, status = -1) => async dispatch => {
  dispatch({ type: actionTypes.SET_LUNCH_HOUR_STATUS, payload: { loading, status } });
}

export const ResetSetLunchHour = () => async dispatch => {
  dispatch({ type: actionTypes.SET_LUNCH_HOUR, payload: null });
}

export const SetLunchHour = (userId, lunchHour) => async dispatch => {
  dispatch(ResetSetLunchHourStatus(true, -1));

  try {
    const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
    const config = {
      headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
    };
    const user = await axios.post(`/user/${userId}/work-schedule/lunch`, lunchHour, config);

    const { status, data } = user;

    if (status === 200) {
      dispatch({
        type: actionTypes.SET_LUNCH_HOUR,
        payload: data,
      });
    }

  } catch (error) {
    console.log(error);
    dispatch(ResetSetLunchHourStatus(false, 500));
  }
};

export const ResetGetNextClockStatus = (loading = false, status = -1) => async dispatch => {
  dispatch({ type: actionTypes.GET_NEXT_CLOCK_STATUS, payload: { loading, status } });
}

export const GetNextCLock = () => async dispatch => {
  dispatch(ResetGetNextClockStatus(true, -1));
  try {
    const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
    const config = {
      headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
    };
    const response = await axios.get(`/user/clock`, config);

    const { status, data } = response;

    if (status === 200) {
      dispatch({
        type: actionTypes.GET_NEXT_CLOCK,
        payload: data,
      });
    }
  } catch (error) {
    console.error(error)
    dispatch(ResetGetNextClockStatus(false, 500));
  }
}

export const ResetGetMissingClocksStatus = (loading = false, status = -1) => dispatch => {
  dispatch({ type: actionTypes.GET_MISSING_CLOCKS_STATUS, payload: { loading, status } });
}

export const GetMissingClocks = () => async dispatch => {
  dispatch(ResetGetMissingClocksStatus(true, -1));
  try {
    const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
    const config = {
      headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
    };
    const response = await axios.get(`/user/missing-clocks`, config);

    const { status, data } = response;

    if (status === 200) {
      dispatch({
        type: actionTypes.GET_MISSING_CLOCKS,
        payload: data,
      });
    }
  } catch (error) {
    console.error(error)
    dispatch(ResetGetMissingClocksStatus(false, 500));
  }
}

export const ResetSetMissingClockStatus = (loading = false, status = -1) => dispatch => {
  dispatch({ type: actionTypes.SET_APPROVE_MISSING_CLOCK_STATUS, payload: { loading, status } });
}

export const SetApproveMissingClock = (userId, form) => async dispatch => {
  dispatch(ResetSetMissingClockStatus(true, -1));

  try {
    const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
    const config = {
      headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
    };
    const user = await axios.post(`/user/${userId}/work-schedule/approve-missing-clock`, form, config);

    const { status, data } = user;

    if (status === 201) {
      dispatch({
        type: actionTypes.SET_APPROVE_MISSING_CLOCK,
        payload: data,
      });
    }

  } catch (error) {
    console.error(error);
    dispatch(ResetSetMissingClockStatus(false, 500));
  }
}

export const ResetCreateClockStatus = (loading = false, status = -1) => async dispatch => {
  dispatch({ type: actionTypes.CREATE_CLOCK_STATUS, payload: { loading, status } });
}

export const CreateClock = form => async dispatch => {
  dispatch(ResetCreateClockStatus(true, -1));

  try {
    const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
    const config = {
      headers: { Authorization: `Bearer ${token}` }, // Agregar el token en el header
    };
    const user = await axios.post(`/user/clock`, form, config);

    const { status, data } = user;

    if (status === 201) {
      dispatch({
        type: actionTypes.CREATE_CLOCK,
        payload: data,
      });
    }

  } catch (error) {
    console.log(error);
    dispatch(ResetCreateClockStatus(false, 500));
  }
}

export const ResetGetClockReportStatus = (loading = false, status = -1) => dispatch => {
  dispatch({ type: actionTypes.GET_CLOCK_REPORT_STATUS, payload: { loading, status } });
}

export const GetClockReport = form => async dispatch => {
  dispatch(ResetGetClockReportStatus(true, -1));
  try {
    const token = localStorage.getItem("token"); // Obtener el token desde el localStorage
    const config = { headers: { Authorization: `Bearer ${token}` } };
    const response = await axios.get(`/user/report-clocks?fromDate=${form?.fromDate ?? ''}&toDate=${form?.toDate ?? ''}`, config);

    const { status, data } = response;
    console.log(data)
    if (status === 200) {
      dispatch({
        type: actionTypes.GET_CLOCK_REPORT,
        payload: data,
      });
    }
  } catch (error) {
    console.error(error)
    dispatch(ResetGetClockReportStatus(false, 500));
  }
}