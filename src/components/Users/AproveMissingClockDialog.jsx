import { formApproveMissinClockInitialState } from '@/data/formInitialStates'
import { testTarimaObservation } from '@/helpers/helpersForm'
import { GetMissingClocks, ResetSetMissingClockStatus, SetApproveMissingClock } from '@/redux/actions/users/userActions'
import { Button, Dialog, DialogBody, DialogFooter, DialogHeader, Textarea, Typography } from '@material-tailwind/react'
import PropTypes from 'prop-types'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

const AproveMissingClockDialog = ({open,setOpen,attendance}) => {

    const dispatch = useDispatch();
    const {value} = useSelector(state => state.languaje)
    const {isLoading, status} = useSelector(state => state.userControl)

    const [form, setForm] = useState(formApproveMissinClockInitialState);
    const [buttonDelay, setButtonDelay] = useState(false);
    const [textMsg, setTextMsg] = useState('');
    const [textcolor, setTextcolor] = useState('text-green-600');

    useEffect(() => {
        const delay = setTimeout(() => setButtonDelay(false), 3000);
        return () => clearTimeout(delay);
    },[buttonDelay])

    useEffect(() => {
        if(!textMsg) return
        const delay = setTimeout(() => setTextMsg(''), 2000);
        return () => clearTimeout(delay);
    },[textMsg])

    useEffect(() => {
        if(status.setApproveMissingClock === -1) return

        if(status.setApproveMissingClock === 201){            
            dispatch(ResetSetMissingClockStatus())
            setTextMsg(value === 'En' ? "The clock was approved successfully." : "El checador fue aprobado con éxito.")
            setTextcolor('text-green-600')
            dispatch(GetMissingClocks())
            setForm(formApproveMissinClockInitialState)
            setTimeout(() => setOpen(false), 2000);
            return
        }

        setTextMsg(value === 'En' ? "An error occurred while approving the clock." : "Ocurrió un error al aprobar el checador.")
        setTextcolor('text-red-600')

    },[status.setApproveMissingClock])

    const handleClick = (form, userId, attendanceId) => {
        setButtonDelay(true);
        console.log(form)
        if(!userId || !attendanceId) return
        const prepareForm = {...form, attendanceId}
        dispatch(SetApproveMissingClock(userId, prepareForm))
    }

  return (
    <Dialog open={open} handler={setOpen} size='md'  >
        <DialogHeader>
            <h1 className="text-pink-900 font-semibold text-xl ">
                { value === 'En' ? "Aprove Missing Clock" : "Aprobar checado faltante" }
            </h1>
        </DialogHeader>

        <DialogBody>
            <Typography variant='h2' className=' flex flex-col text-indigo-600 text-sm my-4' >
                { value === 'En' ? "Approve clock for:" : "Liberar checador para el siguiente usuario:" }
                <span className='text-lg text-indigo-900' >
                    {attendance?.User?.firstName || ''} {attendance?.User?.lastName || ''}
                </span>
            </Typography>
            <Textarea
                label={value === 'En' ? "Comment" : "Comentario"}
                value={form.comment}
                onChange={e => setForm({...form, comment: e.target.value})}
                onBlur={e => setForm({...form, comment: e.target.value.trim()})}
                maxLength={400}
                error= {!testTarimaObservation(form.comment)}
                required
            />
            <Typography variant="small" >
                { value === 'En' ? "The comment is mandatory with a maximum of 400 characters." : "El comentario es obligatorio con un máximo de 400 caracteres." }
            </Typography>
        </DialogBody>

        <DialogFooter className='flex gap-4' >
            <Typography variant='small' className={`${textcolor}`} >
                {textMsg }
            </Typography>
            <Button color="indigo" variant="text" onClick={setOpen}>
                {value === 'En' ? "Close" : "Cerrar"}
            </Button>
            <Button 
                color="indigo" 
                varian="contained"
                loading={isLoading.setApproveMissingClock}
                disabled={!testTarimaObservation(form.comment) || buttonDelay}
                onClick={() => handleClick(form,attendance?.User?.id ?? null, attendance?.id ?? null)}
            >
                    {value === 'En' ? "Approve" : "Aprobar"}
            </Button>
        </DialogFooter>

    </Dialog>
  )
}

AproveMissingClockDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  setOpen: PropTypes.func.isRequired,
  attendance: PropTypes.object.isRequired,
}

export default AproveMissingClockDialog