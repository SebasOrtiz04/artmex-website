const date = new Date();

export const tarimaFormInitialState = {
  "weight": 0,
  "height": "",
  "wide": "",
  "large": "",
  "substoreId": "",
  "detailTarima": "",
  "printerId": 1,
  "boxes": []
}

export const tarimaValidateInitialState = {
  "height": false,
  "substoreId": false,
  "detailTarima": true,
  "wide": false,
  "large": false
}

export const tarimaBoxtoFindInitialState = {
  "boxId": null
}

export const loteFormInitialState = {
  "dateLote": date,
  "totalAmmount": "",
  "dateViatico": "",
  "mealViatico": "",
  "fuelViatico": "",
  "hotelViatico": "",
  "casetasViatico": "",
  "otherViatico": "",
  "totalViatico": 0,
  "totalCost": 0,
  "microLot": [
    {
      "productId": "",
      "artisanId": "",
      "typeBox": "adquisicion",
      "dateBox": date,
      "ammountBox": "",
      "ammountProduct": "",
      "ammountProducBox": "",
      "adquisitionCost": "",
      "pricePerProduct": ""
    }
  ]
}

export const loteformValidateInitialState = {
  dateViatico: false,
  mealViatico: false,
  fuelViatico: false,
  otherViatico: false,
  hotelViatico: false,
}

export const loteValidatedMicrolotsInitialState = [
  {
    "productId": false,
    "artisanId": false,
    "ammountBox": false,
    "pricePerProduct": false
  }
]

export const addProductsToBoxInitialState = {
  id: -1,
  ammount: ''
}

export const formBoxInitialState = {
  "high": "",
  "wide": "",
  "large": "",
  "type": "empaque",
  "height": "",
  "date": date,
  "substoreId": "",
  "detailOrder": "",
  "printerId": 1,
  "namePrinter": "Puebla 1",
  "products": [],
  "boxToCreate": "1"
}

export const formFilterBoxInitialState = {
  "boxId": null,
  "ProductId": null,
  "userId": null
}

export const validateBoxFormInitialState = {
  "high": false,
  "wide": false,
  "large": false,
  "height": false,
  "substoreId": false,
  "detailOrder": false
}

export const formTarimaInitialState = {
  "weight": 22,
  "height": "",
  "wide": "",
  "large": "",
  "substoreId": "",
  "detailTarima": "",
  "printerId": 1,
  "boxes": []
}

export const filterUsersInitialState = {
  "roleStack": undefined,
  "country": undefined,
  "permissionStack": undefined,
  "userName": "",
  "firstName": "",
  "state": true
}

export const formScheduleInitialState = {
  "clockIn": "",
  "clockOut": ""
}

export const formLunchHourInitialState = {
  "lunchClockIn": "",
  "lunchClockOut": ""
}

export const formApproveMissinClockInitialState = {
  "comment": null,
  "attendanceId": null
}

export const formSelectUserShceduleInitialState = { userId: '' }

export const chekerButtons = [
  { key: 'ClockIn', lunch: false, es: 'Entrada', en: 'In' },
  { key: 'LunchClockOut', lunch: true, es: 'Salida a comer', en: 'Lunch Out' },
  { key: 'LunchClockIn', lunch: true, es: 'Entrada de comer', en: 'Lunch In' },
  { key: 'ClockOut', lunch: false, es: 'Salida', en: 'Out' },
]

export const formSignInReportInitialState = {
  "userName": "",
  "password": ""
}