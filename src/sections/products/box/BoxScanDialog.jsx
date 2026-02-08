import { FindScanBox, ResetFindScanBox, SetScanBox } from "@/redux/actions/printer/printersActions"
import { Button, Dialog, DialogBody, DialogFooter, DialogHeader, Input, Spinner, Typography } from "@material-tailwind/react"

import { useEffect, useRef, useState } from "react"
import { useDispatch, useSelector } from "react-redux"

import { handlerEnter } from "@/helpers/helpersForm"
import {
  FaArrowLeft, FaExclamation,
  FaQrcode
} from "react-icons/fa"
import { useNavigate } from "react-router-dom"

const BoxScanDialog = () => {


  const dispatch = useDispatch();
  const navigate = useNavigate();
  const languaje = useSelector(state => state.languaje)
  const acronimos = useSelector(state => state.acronimos);
  const { pendingScanBox, isLoading, status } = useSelector(state => state.labelControl);
  const inputRef = useRef(null);

  //Manejador par abrir dialogo
  const [alertMsg, setAlertMsg] = useState('')
  const [inputToFind, setInputToFind] = useState("");
  const [open2, setOpen2] = useState(false);

  useEffect(() => {

    if (typeof pendingScanBox === "object" || someLoads()) {
      setOpen2(true)
      return
    }

  }, [pendingScanBox, isLoading])

  useEffect(() => {
    const { findPendingBox } = status;
    if (findPendingBox === 204)
      setTimeout(() => setOpen2(false), 500)

    inputRef?.current?.focus();

  }, [status.findPendingBox])

  useEffect(() => {
    const { setScanBox } = status;
    if (setScanBox === 200)
      dispatch(FindScanBox())
  }, [status.setScanBox])

  const someLoads = () => Object.values(isLoading).includes(true);

  //Manejador de filtrado de acrónimos
  const handleFilterLabels = () => {

    let count = 0;

    acronimos.forEach(({ acronimo }) => {

      const regex = new RegExp(`\\b${acronimo}\\d+\\b`, 'i');
      const isThisLabel = regex.test(inputToFind)
      let digitsRegex;
      let digitsMatch;

      if (isThisLabel) {
        count++
        switch (acronimo) {
          case 'BOX':
            digitsRegex = new RegExp(`\\b${acronimo}(\\d+)\\b`, 'i');
            digitsMatch = inputToFind.match(digitsRegex);

            if (parseInt(digitsMatch[1]) === pendingScanBox?.id) {
              dispatch(SetScanBox({ "id": digitsMatch[1] }));
              setTimeout(() => {
                dispatch(ResetFindScanBox());
              }, 10);
              return;
            }

            setAlertMsg("La caja escaneada no coincide");
            return;

          case 'TAR':
            setAlertMsg(`La etiqueta pertenece a una Tarima`)
            return;

          case 'EMB':
            setAlertMsg(`La etiqueta pertenece a un Embarque`)
            return;

          case 'STO':
            setAlertMsg(`La etiqueta pertenece a un Almacén`)
            return;

          case 'SST':
            setAlertMsg(`La etiqueta pertenece a un Embarque`)
            return;
        }
      }
    })

    if (count === 0)
      setAlertMsg(`Etiqueta o código incorrecto`)

    setInputToFind('')

  }


  return (
    <Dialog open={open2} size="xl">
      <DialogHeader className="flex justify-between items-start">
        <div>
          {languaje.value === 'En' ? 'Scan label of' : 'Escanne etiqueta de'} BOX{pendingScanBox?.id}
          <Typography variant="lead">
            {languaje.value === 'En' ? 'Pending labels' : 'Etiquetas pendientes:'} {pendingScanBox?.countpending}
          </Typography>
        </div>
        <Button onClick={() => navigate('/admin/empaque')} className="flex items-center gap-2 bg-indigo-900 " >
          <FaArrowLeft />
          Atrás
        </Button>
      </DialogHeader>
      <DialogBody divider className='flex flex-col items-center p-4 gap-10'>


        <div className="h-12 flex items-center justify-center">
          {
            someLoads()
              ? (<Spinner color="indigo" className="text-4xl" />)
              : (<FaQrcode className="text-4xl" />)
          }
        </div>

        <Input label={languaje.value === 'En' ? 'Scan label' : 'Escanne etiqueta'} value={inputToFind}
          onChange={e => setInputToFind(e.target.value)}
          onKeyDown={e => handlerEnter(e, handleFilterLabels)}
          disabled={someLoads()}
          inputRef={inputRef}
        />

        {
          alertMsg !== ""
          && (
            <Typography variant="h4" color="red" className="flex items-center gap-2">
              {alertMsg}
              <FaExclamation />
            </Typography>
          )
        }
      </DialogBody>
      <DialogFooter>
        <Typography variant="h6" color="red" className="flex items-center gap-2">
          {
            languaje.value === 'En'
              ? 'A new box cannot be created until the label is validated'
              : 'No se puede crear una nueva caja hasta validar la etiqueta'
          }
        </Typography>
      </DialogFooter>
    </Dialog>
  )
}


export default BoxScanDialog
