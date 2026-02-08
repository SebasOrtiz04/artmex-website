import { actionTypes } from "../constants/action-types";


const productControl = {
  nameList: [],
  freeProducts: null,
  allProducts: [],
  status: {
    getNameList: -1,
    getFreeProducts: -1,
    getAllProducts: -1,
  },
  isLoading: {
    getNameList: false,
    getFreeProducts: false,
    getAllProducts: false,
  }
}

const boxControl = {
  allBoxes: null,
  boxCreated: null,
  boxByUid: null,
  status: {
    getAllBoxes: -1,
    createBox: -1,
    getBoxByUid: -1,
  },
  isLoading: {
    getAllBoxes: false,
    createBox: false,
    getBoxByUid: false,
  }
}

const labelControl = {
  pendingScanBox: "",
  setScanBox: {},
  status: {
    findPendingBox: -1,
    setScanBox: -1,
  },
  isLoading: {
    findPendingBox: false,
    setScanBox: false,
  }
}

const tarimaControl = {
  getTarimaReport: null,
  status: {
    getTarimaReport: -1,
  },
  isLoading: {
    getTarimaReport: false,
  }
}

const userControl = {
  workSchedule: null,
  lunchHour: null,
  nextClock: null,
  missingClocks: [],
  approveMissingClock: null,
  newClock: null,
  clockReport: null,
  token: null,
  status: {
    setWorkSchedule: -1,
    setLunchHour: -1,
    getNextClock: -1,
    getMissingClocks: -1,
    setApproveMissingClock: -1,
    createClock: -1,
    getClockReport: -1,
    loginUser: -1,
    getAuthUser: -1,
  },
  isLoading: {
    setWorkSchedule: false,
    setLunchHour: false,
    getNextClock: false,
    getMissingClocks: false,
    setApproveMissingClock: false,
    createClock: false,
    getClockReport: false,
    loginUser: false,
    getAuthUser: false,
  }
}

const initialState = {
  boxControl: boxControl,
  productControl: productControl,
  labelControl: labelControl,
  tarimaControl: tarimaControl,
  userControl: userControl,
  allUsers: [],
  userCreated: {},
  userById: {},
  deleteUser: {},
  userUpdated: {},

  token: "",
  languaje: { value: "Esp", label: "Esp" },
  artisanCrated: {},
  productCrated: {},
  clientCreated: {},
  loteCreated: {},
  scraptCreated: {},
  storeCreated: {},
  returnCreated: {},
  tarimaCreated: {},
  tarimaUncreated: {},
  currentWeigh: {},
  traspaleoInternoCreated: {},
  choferCreated: {},
  trailerCreated: {},
  pedidoCreated: {},
  priceCreated: {},
  createdExportCost: {},
  createdDescarga: {},
  reimpresion: {},
  sale: {},
  loadingSale: false,
  pay: {},
  pendingScanTar: "",
  filterPrice: [],
  allPrices: [],
  allCountries: [],
  allProducts: [],
  allArtisans: [],
  allLotes: [],
  allClients: [],
  allScrapt: [],
  allStores: [],
  allBoxes: [],
  filterBoxes: [],
  allReturns: [],
  allTarimas: [],
  allTraspaleos: [],
  allTransits: [],
  aloadingTransits: false,
  allChoferes: [],
  allTrailers: [],
  allPedidos: [],
  allDescargas: [],
  allChecks: [],
  allSales: [],
  allPays: [],
  tarimaById: {},
  login: {},
  error: null,
  loading: false,
  status: "",
  downloaded: {},
  deleteArtisan: {},
  permisosUpdated: {},
  storeUpdated: {},
  productUpdated: {},
  artisanUpdated: {},
  checkIn: {},
  checkOutLunch: {},
  checkInLunch: {},
  checkOut: {},
  secretWord: {},
  newSecretWord: {},
  refilledPedido: {},
  monthSales: {},
  loadingSales: false,
  monthGastos: {},
  loadingGastos: false,
  pendingsPays: {},
  loadingPays: false,
  monthBoxes: "",
  loadingBoxes: false,
  dailyBoxes: [],
  loadingDalyBoxes: false,
  weeklyBoxes: [],
  loadingWeeklyBoxes: false,
  monthlyBoxes: [],
  loadingMonthlyBoxes: false,

  roles: [
    "administrador",
    "transportista",
    "gerente",
    "empacador",
    "etiquetador"
  ],

  permisos: [
    {
      etiqueta: 'Usuarios',
      ver: 'verUsuarios',
      crear: 'crearUsuarios',
      editar: 'editarUsuarios',
      eliminar: 'eliminarUsuarios',

    },
    {
      etiqueta: 'Artesanos',
      ver: 'verUsuarios',
      crear: 'crearUsuarios',
      editar: 'editarUsuarios',
      eliminar: 'eliminarUsuarios',

    },
    {
      etiqueta: 'Productos',
      ver: 'verUsuarios',
      crear: 'crearUsuarios',
      editar: 'editarUsuarios',
      eliminar: 'eliminarUsuarios',

    },
    {
      etiqueta: 'Lotes',
      ver: 'verUsuarios',
      crear: 'crearUsuarios',
      editar: 'editarUsuarios',
      eliminar: 'eliminarUsuarios',

    },
    {
      etiqueta: 'Empaque',
      ver: 'verUsuarios',
      crear: 'crearUsuarios',
      editar: 'editarUsuarios',
      eliminar: 'eliminarUsuarios',

    },
    {
      etiqueta: 'Entarimado',
      ver: 'verUsuarios',
      crear: 'crearUsuarios',
      editar: 'editarUsuarios',
      eliminar: 'eliminarUsuarios',

    },
    {
      etiqueta: 'Almacenes',
      ver: 'verUsuarios',
      crear: 'crearUsuarios',
      editar: 'editarUsuarios',
      eliminar: 'eliminarUsuarios',

    },
    {
      etiqueta: 'Traspaleo',
      ver: 'verUsuarios',
      crear: 'crearUsuarios',
      editar: 'editarUsuarios',
      eliminar: 'eliminarUsuarios',

    },
    {
      etiqueta: 'Clientes',
      ver: 'verUsuarios',
      crear: 'crearUsuarios',
      editar: 'editarUsuarios',
      eliminar: 'eliminarUsuarios',

    },
    {
      etiqueta: 'Devoluciones',
      ver: 'verUsuarios',
      crear: 'crearUsuarios',
      editar: 'editarUsuarios',
      eliminar: 'eliminarUsuarios',

    },
    {
      etiqueta: 'Scrap',
      ver: 'verUsuarios',
      crear: 'crearUsuarios',
      editar: 'editarUsuarios',
      eliminar: 'eliminarUsuarios',

    }
  ],

  colores: [
    "Amarillo",
    "Azul",
    "Blanco",
    "Café",
    "Coral",
    "Dorado",
    "Gris",
    "Marrón",
    "Morado",
    "Naranja",
    "Negro",
    "Oro",
    "Plateado",
    "Rojo",
    "Rosa",
    "Turquesa",
    "Verde",
    "Verde menta",
    "Violeta"
  ],

  acronimos: [
    {
      acronimo: 'BOX',
      descripcion: 'Etiqueta de caja'
    },
    {
      acronimo: 'TAR',
      descripcion: 'Etiqueta de tarima'
    },
    {
      acronimo: 'EMB',
      descripcion: 'Etiqueta de Embarque'
    },
    {
      acronimo: 'STO',
      descripcion: 'Etiqueta de Almacén'
    },
    {
      acronimo: 'SST',
      descripcion: 'Etiqueta de Sub Almacén'
    },
  ],

  selectStyle: 'w-full text-sm text-blue-gray-600'

};

export default function rootReducer(state = initialState, action) {
  switch (action.type) {
    case actionTypes.CREATE_USER:
      return {
        ...state,
        userCreated: action.payload,
      };
    case actionTypes.GET_ALL_USERS:
      return {
        ...state,
        allUsers: action.payload,
      };
    case actionTypes.FILTER_USERS:
      return {
        ...state,
        allUsers: action.payload,
      };
    case actionTypes.SET_TOKEN:
      return {
        ...state,
        token: action.payload,
      };
    case actionTypes.LOGIN_USER:
      return {
        ...state,
        login: action.payload,
      };
    case actionTypes.LOGIN_USER_STATUS:
      return {
        ...state,
        userControl: {
          ...state.userControl,
          status: {
            ...state.userControl.status,
            loginUser: action.payload.status
          },
          isLoading: {
            ...state.userControl.isLoading,
            loginUser: action.payload.loading
          }
        }
      }
    case actionTypes.LOG_OUT:
      return {
        ...state,
        login: action.payload,
      };
    case actionTypes.GET_USER_BY_ID:
      return {
        ...state,
        userById: action.payload
      }
    case actionTypes.CSV_USERS:
      return {
        ...state,
        downloaded: action.payload
      }
    case actionTypes.DOWNLOAD_PDF:
      return {
        ...state,
        downloaded: action.payload
      }
    case actionTypes.DELETE_USER:
      return {
        ...state,
        deleteUser: action.payload
      }
    case actionTypes.UPDATE_PERMISSIONS:
      return {
        ...state,
        permisosUpdated: action.payload
      }
    case actionTypes.MODIFY_USER:
      return {
        ...state,
        userUpdated: action.payload
      }
    case actionTypes.SET_WORK_SCHEDULE:
      return {
        ...state,
        userControl: {
          ...state.userControl,
          workSchedule: action.payload,
          status: {
            ...state.userControl.status,
            setWorkSchedule: 200
          },
          isLoading: {
            ...state.userControl.isLoading,
            setWorkSchedule: false
          }
        }
      }
    case actionTypes.SET_WORK_SCHEDULE_STATUS:
      return {
        ...state,
        userControl: {
          ...state.userControl,
          status: {
            ...state.userControl.status,
            setWorkSchedule: action.payload.status
          },
          isLoading: {
            ...state.userControl.isLoading,
            setWorkSchedule: action.payload.loading
          }
        }
      }
    case actionTypes.SET_LUNCH_HOUR:
      return {
        ...state,
        userControl: {
          ...state.userControl,
          lunchHour: action.payload,
          status: {
            ...state.userControl.status,
            setLunchHour: 200
          },
          isLoading: {
            ...state.userControl.isLoading,
            setLunchHour: false
          }
        }
      }
    case actionTypes.SET_LUNCH_HOUR_STATUS:
      return {
        ...state,
        userControl: {
          ...state.userControl,
          status: {
            ...state.userControl.status,
            setLunchHour: action.payload.status
          },
          isLoading: {
            ...state.userControl.isLoading,
            setLunchHour: action.payload.loading
          }
        }
      }
    case actionTypes.GET_NEXT_CLOCK:
      return {
        ...state,
        userControl: {
          ...state.userControl,
          nextClock: action.payload,
          status: {
            ...state.userControl.status,
            getNextClock: 200
          },
          isLoading: {
            ...state.userControl.isLoading,
            getNextClock: false
          }
        }
      }
    case actionTypes.GET_NEXT_CLOCK_STATUS:
      return {
        ...state,
        userControl: {
          ...state.userControl,
          status: {
            ...state.userControl.status,
            getNextClock: action.payload.status
          },
          isLoading: {
            ...state.userControl.isLoading,
            getNextClock: action.payload.loading
          }
        }
      }
    case actionTypes.GET_MISSING_CLOCKS:
      return {
        ...state,
        userControl: {
          ...state.userControl,
          missingClocks: action.payload,
          status: {
            ...state.userControl.status,
            getMissingClocks: 200
          },
          isLoading: {
            ...state.userControl.isLoading,
            getMissingClocks: false
          }
        }
      }
    case actionTypes.GET_MISSING_CLOCKS_STATUS:
      return {
        ...state,
        userControl: {
          ...state.userControl,
          status: {
            ...state.userControl.status,
            getMissingClocks: action.payload.status
          },
          isLoading: {
            ...state.userControl.isLoading,
            getMissingClocks: action.payload.loading
          }
        }
      }
    case actionTypes.SET_APPROVE_MISSING_CLOCK:
      return {
        ...state,
        userControl: {
          ...state.userControl,
          approveMissingClock: action.payload,
          status: {
            ...state.userControl.status,
            setApproveMissingClock: 201
          },
          isLoading: {
            ...state.userControl.isLoading,
            setApproveMissingClock: false
          }
        }
      }
    case actionTypes.SET_APPROVE_MISSING_CLOCK_STATUS:
      return {
        ...state,
        userControl: {
          ...state.userControl,
          status: {
            ...state.userControl.status,
            setApproveMissingClock: action.payload.status
          },
          isLoading: {
            ...state.userControl.isLoading,
            setApproveMissingClock: action.payload.loading
          }
        }
      }
    case actionTypes.CREATE_CLOCK:
      return {
        ...state,
        userControl: {
          ...state.userControl,
          newClock: action.payload,
          status: {
            ...state.userControl.status,
            createClock: 201
          },
          isLoading: {
            ...state.userControl.isLoading,
            createClock: false
          }
        }
      }
    case actionTypes.CREATE_CLOCK_STATUS:
      return {
        ...state,
        userControl: {
          ...state.userControl,
          status: {
            ...state.userControl.status,
            createClock: action.payload.status
          },
          isLoading: {
            ...state.userControl.isLoading,
            createClock: action.payload.loading
          }
        }
      }
    case actionTypes.GET_CLOCK_REPORT:
      return {
        ...state,
        userControl: {
          ...state.userControl,
          clockReport: action.payload,
          status: {
            ...state.userControl.status,
            getClockReport: 200
          },
          isLoading: {
            ...state.userControl.isLoading,
            getClockReport: false
          }
        }
      }
    case actionTypes.GET_CLOCK_REPORT_STATUS:
      return {
        ...state,
        userControl: {
          ...state.userControl,
          status: {
            ...state.userControl.status,
            getClockReport: action.payload.status
          },
          isLoading: {
            ...state.userControl.isLoading,
            getClockReport: action.payload.loading
          }
        }
      }
    case actionTypes.GET_AUTH_USER:
      return {
        ...state,
        login: action.payload,
        userControl: {
          ...state.userControl,
          status: {
            ...state.userControl.status,
            getAuthUser: 200
          },
          isLoading: {
            ...state.userControl.isLoading,
            getAuthUser: false
          }
        }
      }
    case actionTypes.GET_AUTH_USER_STATUS:
      return {
        ...state,
        userControl: {
          ...state.userControl,
          status: {
            ...state.userControl.status,
            getAuthUser: action.payload.status
          },
          isLoading: {
            ...state.userControl.isLoading,
            getAuthUser: action.payload.loading
          }
        }
      }
    case actionTypes.GET_ALL_COUNTRIES:
      return {
        ...state,
        allCountries: action.payload
      }
    case actionTypes.SET_LOADING:
      return {
        ...state,
        loading: action.payload
      }
    case actionTypes.SET_STATUS:
      return {
        ...state,
        status: action.payload
      }
    case actionTypes.GET_ALL_ARTISANS:
      return {
        ...state,
        allArtisans: action.payload
      }
    case actionTypes.FILTER_ARTISANS:
      return {
        ...state,
        allArtisans: action.payload
      }
    case actionTypes.CREATE_ARTISAN:
      return {
        ...state,
        artisanCrated: action.payload
      }
    case actionTypes.DELETE_ARTISAN:
      return {
        ...state,
        deleteArtisan: action.payload
      }
    case actionTypes.MODIFY_ARTISAN:
      return {
        ...state,
        artisanUpdated: action.payload
      }
    case actionTypes.GET_ALL_PRODUCTS:
      return {
        ...state,
        productControl: {
          ...state.productControl,
          allProducts: action.payload,
          status: {
            ...state.productControl.status,
            getAllProducts: 200
          },
          isLoading: {
            ...state.productControl.isLoading,
            getAllProducts: false
          }
        }
      }
    case actionTypes.GET_ALL_PRODUCTS_STATUS:
      return {
        ...state,
        productControl: {
          ...state.productControl,
          status: {
            ...state.productControl.status,
            getAllProducts: action.payload.status
          },
          isLoading: {
            ...state.productControl.isLoading,
            getAllProducts: action.payload.loading
          }
        }
      }
    case actionTypes.GET_NAMELIST_PRODUCTS:
      return {
        ...state,
        productControl: {
          ...state.productControl,
          nameList: action.payload,
          status: {
            ...state.productControl.status,
            getNameList: 200
          },
          isLoading: {
            ...state.productControl.isLoading,
            getNameList: false
          }
        }
      }
    case actionTypes.GET_NAMELIST_PRODUCTS_STATUS:
      return {
        ...state,
        productControl: {
          ...state.productControl,
          status: {
            ...state.productControl.status,
            getNameList: action.payload.status
          },
          isLoading: {
            ...state.productControl.isLoading,
            getNameList: action.payload.loading
          }
        }
      }
    case actionTypes.GET_FREE_PRODUCTS:
      return {
        ...state,
        productControl: {
          ...state.productControl,
          freeProducts: action.payload,
          status: {
            ...state.productControl.status,
            getFreeProducts: 200
          },
          isLoading: {
            ...state.productControl.isLoading,
            getFreeProducts: false
          }
        }
      }
    case actionTypes.GET_FREE_PRODUCTS_STATUS:
      return {
        ...state,
        productControl: {
          ...state.productControl,
          status: {
            ...state.productControl.status,
            getFreeProducts: action.payload.status
          },
          isLoading: {
            ...state.productControl.isLoading,
            getFreeProducts: action.payload.loading
          }
        }
      }
    case actionTypes.FILTER_PRODUCTS:
      return {
        ...state,
        allProducts: action.payload
      }
    case actionTypes.CREATE_PRODUCT:
      return {
        ...state,
        productCrated: action.payload
      }
    case actionTypes.MODIFY_PRODUCTS:
      return {
        ...state,
        productUpdated: action.payload
      }
    case actionTypes.CREATE_LOTE:
      return {
        ...state,
        loteCrated: action.payload
      }
    case actionTypes.GET_ALL_LOTES:
      return {
        ...state,
        allLotes: action.payload
      }
    case actionTypes.FILTER_LOTES:
      return {
        ...state,
        allLotes: action.payload
      }
    case actionTypes.CREATE_CLIENT:
      return {
        ...state,
        clientCreated: action.payload
      }
    case actionTypes.GET_ALL_CLIENTS:
      return {
        ...state,
        allClients: action.payload
      }
    case actionTypes.FILTER_CLIENTS:
      return {
        ...state,
        allClients: action.payload
      }
    case actionTypes.CREATE_SCRAPT:
      return {
        ...state,
        scraptCreated: action.payload
      }
    case actionTypes.GET_ALL_SCRAPT:
      return {
        ...state,
        allScrapt: action.payload
      }
    case actionTypes.FILTER_SCRAPT:
      return {
        ...state,
        allScrapt: action.payload
      }
    case actionTypes.CREATE_STORE:
      return {
        ...state,
        storeCreated: action.payload
      }
    case actionTypes.GET_ALL_STORES:
      return {
        ...state,
        allStores: action.payload
      }
    case actionTypes.FILTER_STORES:
      return {
        ...state,
        allStores: action.payload
      }
    case actionTypes.MODIFY_STORE:
      return {
        ...state,
        storeUpdated: action.payload
      }
    case actionTypes.CREATE_BOX:
      return {
        ...state,
        boxControl: {
          ...state.boxControl,
          boxCreated: action.payload,
          status: {
            createBox: 201
          },
          isLoading: {
            createBox: false
          }
        }
      }
    case actionTypes.CREATE_BOX_STATUS:
      return {
        ...state,
        boxControl: {
          ...state.boxControl,
          status: {
            createBox: action.payload.status
          },
          isLoading: {
            createBox: action.payload.loading
          }
        }
      }
    case actionTypes.GET_ALL_BOXES:
      return {
        ...state,
        boxControl: {
          ...state.boxControl,
          allBoxes: action.payload,
          status: {
            getAllBoxes: 200
          },
          isLoading: {
            getAllBoxes: false
          }
        }
      }
    case actionTypes.GET_ALL_BOXES_STATUS:
      return {
        ...state,
        boxControl: {
          ...state.boxControl,
          status: {
            ...state.boxControl.status,
            getAllBoxes: action.payload.status
          },
          isLoading: {
            ...state.boxControl.isLoading,
            getAllBoxes: action.payload.loading
          }
        }
      }
    case actionTypes.GET_BOX_BY_UID:
      return {
        ...state,
        boxControl: {
          ...state.boxControl,
          boxByUid: action.payload,
          status: {
            ...state.boxControl.status,
            getBoxByUid: 200
          },
          isLoading: {
            ...state.boxControl.isLoading,
            getBoxByUid: false
          }
        }
      }
    case actionTypes.GET_BOX_BY_UID_STATUS:
      return {
        ...state,
        boxControl: {
          ...state.boxControl,
          status: {
            ...state.boxControl.status,
            getBoxByUid: action.payload.status
          },
          isLoading: {
            ...state.boxControl.isLoading,
            getBoxByUid: action.payload.loading
          }
        }
      }
    case actionTypes.FILTER_BOXES:
      return {
        ...state,
        allBoxes: action.payload
      }
    case actionTypes.GET_FILTER_BOXES:
      return {
        ...state,
        filterBoxes: action.payload
      }
    case actionTypes.CREATE_RETURN:
      return {
        ...state,
        returnCreated: action.payload
      }
    case actionTypes.GET_ALL_RETURNS:
      return {
        ...state,
        allReturns: action.payload
      }
    case actionTypes.FILTER_RETURNS:
      return {
        ...state,
        allReturns: action.payload
      }
    case actionTypes.CREATE_TARIMA:
      return {
        ...state,
        tarimaCreated: action.payload
      }
    case actionTypes.GET_ALL_TARIMAS:
      return {
        ...state,
        allTarimas: action.payload
      }
    case actionTypes.FILTER_TARIMAS:
      return {
        ...state,
        allTarimas: action.payload
      }
    case actionTypes.FIND_TARIMA:
      return {
        ...state,
        tarimaById: action.payload
      }
    case actionTypes.GET_TARIMA_REPORT:
      return {
        ...state,
        tarimaControl: {
          ...state.tarimaControl,
          getTarimaReport: action.payload,
          status: {
            ...state.tarimaControl.status,
            getTarimaReport: 200
          },
          isLoading: {
            ...state.tarimaControl.isLoading,
            getTarimaReport: false
          }
        }
      }
    case actionTypes.GET_TARIMA_REPORT_STATUS:
      return {
        ...state,
        tarimaControl: {
          ...state.tarimaControl,
          status: {
            ...state.tarimaControl.status,
            getTarimaReport: action.payload.status
          },
          isLoading: {
            ...state.tarimaControl.isLoading,
            getTarimaReport: action.payload.loading
          }
        }
      }
    case actionTypes.UNCREATE_TARIMA:
      return {
        ...state,
        tarimaUncreated: action.payload
      }
    case actionTypes.SET_WEIGH:
      return {
        ...state,
        currentWeigh: action.payload
      }
    case actionTypes.GET_WEIGH:
      return {
        ...state,
        currentWeigh: action.payload
      }
    case actionTypes.RESET_WEIGH:
      return {
        ...state,
        currentWeigh: action.payload
      }
    case actionTypes.CREATE_TRASPALEO_INTERNO:
      return {
        ...state,
        traspaleoInternoCreated: action.payload
      }
    case actionTypes.GET_ALL_TRASPALEOS:
      return {
        ...state,
        allTraspaleos: action.payload
      }
    case actionTypes.GET_ALL_TRANSITS:
      return {
        ...state,
        allTransits: action.payload
      }
    case actionTypes.SET_LOADING_TRANSITS:
      return {
        ...state,
        loadingTransits: action.payload
      }
    case actionTypes.SET_EXPORT_COST:
      return {
        ...state,
        createdExportCost: action.payload
      }
    case actionTypes.CREATE_DESCARGA:
      return {
        ...state,
        createdDescarga: action.payload
      }
    case actionTypes.GET_ALL_DESCARGAS:
      return {
        ...state,
        allDescargas: action.payload
      }
    case actionTypes.CREATE_CHOFER:
      return {
        ...state,
        choferCreated: action.payload
      }
    case actionTypes.GET_ALL_CHOFERES:
      return {
        ...state,
        allChoferes: action.payload
      }
    case actionTypes.CREATE_TRAILER:
      return {
        ...state,
        trailerCreated: action.payload
      }
    case actionTypes.GET_ALL_TRAILERS:
      return {
        ...state,
        allTrailers: action.payload
      }
    case actionTypes.CREATE_PEDIDO:
      return {
        ...state,
        pedidoCreated: action.payload
      }
    case actionTypes.GET_ALL_PEDIDOS:
      return {
        ...state,
        allPedidos: action.payload
      }
    case actionTypes.REFILL_PEDIDOS:
      return {
        ...state,
        refilledPedido: action.payload
      }
    case actionTypes.CREATE_PRICES:
      return {
        ...state,
        priceCreated: action.payload
      }
    case actionTypes.FILTER_PRICE:
      return {
        ...state,
        filterPrice: action.payload
      }
    case actionTypes.GET_ALL_PRICES:
      return {
        ...state,
        allPrices: action.payload
      }
    case actionTypes.FIND_SCAN_BOX:
      return {
        ...state,
        labelControl: {
          ...state.labelControl,
          pendingScanBox: action.payload.data,
          status: {
            ...state.labelControl.status,
            findPendingBox: action.payload.status
          },
          isLoading: {
            ...state.labelControl.isLoading,
            findPendingBox: false
          }
        }
      }
    case actionTypes.FIND_SCAN_BOX_STATUS:
      return {
        ...state,
        labelControl: {
          ...state.labelControl,
          status: {
            ...state.labelControl.status,
            findPendingBox: action.payload.status
          },
          isLoading: {
            ...state.labelControl.isLoading,
            findPendingBox: action.payload.loading
          }
        }
      }
    case actionTypes.SET_SCAN_BOX:
      return {
        ...state,
        labelControl: {
          ...state.labelControl,
          setScanBox: action.payload,
          status: {
            ...state.labelControl.status,
            setScanBox: 200
          },
          isLoading: {
            ...state.labelControl.isLoading,
            setScanBox: false
          }
        }
      }
    case actionTypes.SET_SCAN_BOX_STATUS:
      return {
        ...state,
        labelControl: {
          ...state.labelControl,
          setScanBox: action.payload,
          status: {
            setScanBox: action.payload.status
          },
          isLoading: {
            setScanBox: action.payload.loading
          }
        }
      }
    case actionTypes.FIND_SCAN_TAR:
      return {
        ...state,
        pendingScanTar: action.payload
      }
    case actionTypes.SET_SCAN_TAR:
      return {
        ...state,
        successScanTar: action.payload
      }
    case actionTypes.CREATE_REIMPRESION:
      return {
        ...state,
        reimpresion: action.payload
      }
    case actionTypes.GET_ALL_CHECKS:
      return {
        ...state,
        allChecks: action.payload
      }
    case actionTypes.CHECK_IN:
      return {
        ...state,
        checkIn: action.payload
      }
    case actionTypes.CHECK_OUT_LUNCH:
      return {
        ...state,
        checkOutLunch: action.payload
      }
    case actionTypes.CHECK_IN_LUNCH:
      return {
        ...state,
        checkInLunch: action.payload
      }
    case actionTypes.CHECK_OUT:
      return {
        ...state,
        checkOut: action.payload
      }
    case actionTypes.GET_SECRET_WORD:
      return {
        ...state,
        secretWord: action.payload
      }
    case actionTypes.SET_SECRET_WORD:
      return {
        ...state,
        newSecretWord: action.payload
      }
    case actionTypes.SET_LANGUAJE:
      return {
        ...state,
        languaje: action.payload
      }
    case actionTypes.CREATE_SALE:
      return {
        ...state,
        sale: action.payload
      }
    case actionTypes.GET_ALL_SALES:
      return {
        ...state,
        allSales: action.payload
      }
    case actionTypes.SET_LOADING_SALE:
      return {
        ...state,
        loadingSale: action.payload
      }
    case actionTypes.CREATE_PAY:
      return {
        ...state,
        pay: action.payload
      }
    case actionTypes.GET_ALL_PAYS:
      return {
        ...state,
        allPays: action.payload
      }
    case actionTypes.GET_MONTH_SALES:
      return {
        ...state,
        monthSales: action.payload
      }
    case actionTypes.SET_LOADING_SALES:
      return {
        ...state,
        loadingSales: action.payload
      }
    case actionTypes.GET_MONTH_GASTOS:
      return {
        ...state,
        monthGastos: action.payload
      }
    case actionTypes.SET_LOADING_GASTOS:
      return {
        ...state,
        loadingGastos: action.payload
      }
    case actionTypes.GET_PENDING_PAYS:
      return {
        ...state,
        pendingsPays: action.payload
      }
    case actionTypes.SET_LOADING_PAYS:
      return {
        ...state,
        loadingPays: action.payload
      }
    case actionTypes.GET_MONTH_BOXES:
      return {
        ...state,
        monthBoxes: action.payload
      }
    case actionTypes.SET_LOADING_BOXES:
      return {
        ...state,
        loadingBoxes: action.payload
      }
    case actionTypes.GET_DAILY_BOXES:
      return {
        ...state,
        dailyBoxes: action.payload
      }
    case actionTypes.SET_LOADING_DAILY_BOXES:
      return {
        ...state,
        loadingDalyBoxes: action.payload
      }
    case actionTypes.GET_WEEKLY_BOXES:
      return {
        ...state,
        weeklyBoxes: action.payload
      }
    case actionTypes.SET_LOADING_WEEKLY_BOXES:
      return {
        ...state,
        loadingWeeklyBoxes: action.payload
      }
    case actionTypes.GET_MONTHLY_BOXES:
      return {
        ...state,
        monthlyBoxes: action.payload
      }
    case actionTypes.SET_LOADING_MONTHLY_BOXES:
      return {
        ...state,
        loadingMonthlyBoxes: action.payload
      }
    default:
      return state;
  }
}
