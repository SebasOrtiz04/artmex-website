import { formLunchHourInitialState, formScheduleInitialState } from '@/data/formInitialStates'
import { SetLunchHour, SetWorkSchedule } from '@/redux/actions/users/userActions'
import { Button, Dialog, DialogBody, DialogFooter, DialogHeader, Input, Typography } from '@material-tailwind/react'
import PropTypes from 'prop-types'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

const UserSchedule = ({open, handlerOpen, obj}) => {
  
  const dispatch = useDispatch();
  const {value:languaje} = useSelector(state => state.languaje);
  const {isLoading, status} = useSelector( state => state.userControl)

  const [formSchedule, setformSchedule] = useState(formScheduleInitialState)
  const [formLunchHour, setFormLunchHour] = useState(formLunchHourInitialState)
  const [editedSchedule, setEditedSchedule] = useState(false)
  const [editedLunch, setEditedLunch] = useState(false)
  const [msg, setMsg] = useState('')

  useEffect(() => {
    setformSchedule({
      clockIn: obj?.WorkSchedule?.clockIn || '',
      clockOut: obj?.WorkSchedule?.clockOut || '',
    });

    setFormLunchHour({
      lunchClockIn: obj?.WorkSchedule?.LunchHour?.lunchClockIn || '',
      lunchClockOut: obj?.WorkSchedule?.LunchHour?.lunchClockOut || '',
    });
  }, [obj]);

  useEffect(() => {

    let isEdited = false;
    const scheduleKeys = ['clockIn', 'clockOut'];
    scheduleKeys.forEach( key => {
      if (key in formSchedule && formSchedule[key] !== (obj?.WorkSchedule?.[key] || '')) {
        isEdited = true;
      }
    });

    setEditedSchedule(isEdited)
  },[formSchedule])

  useEffect(() => {

    let isEdited = false;

    const lunchHourKeys = ['lunchClockIn', 'lunchClockOut'];
    lunchHourKeys.forEach( key => {
      if (key in formLunchHour && formLunchHour[key] !== (obj?.WorkSchedule?.LunchHour?.[key] ||'')) {
        isEdited = true;
      }
    });
    setEditedLunch(isEdited)
  },[ formLunchHour])

  useEffect(() => {
    if(status.setWorkSchedule !== 200) return
    const newMsg = languaje === 'Esp' ? 'Horario guardado con éxito' : 'Schedule saved successfully'
    setMsg(newMsg)
    setTimeout(() => setMsg(''), 3500)
  },[status.setWorkSchedule])


  useEffect(() => {
    if(status.setLunchHour !== 200) return
    const newMsg = languaje === 'Esp' ? 'Horario de comida guardado con éxito' : 'Lunch hour saved successfully'
    setMsg(newMsg)
    setTimeout(() => setMsg(''), 3500)
  },[status.setLunchHour])

  const cookHour = form => {
    const newform = new Object();
    Object.keys(form).forEach(key => {
      newform[key] = form[key].length === 5 ? `${form[key]}:00` : form[key];
    });
    return newform;
  }

  const handlerSetWorkSchedule = (id,form) => dispatch(SetWorkSchedule(id, cookHour(form)))

  const handlerSetLunchHour = (id,form) => dispatch(SetLunchHour(id, cookHour(form)))

  return (
    <Dialog open={open} handler={handlerOpen} size='xl'  >
        <DialogHeader>
            <Typography variant="h4" className="text-indigo-900/80">
                {languaje === 'Esp' ? 'Horario de Usuario' : 'Schedule of User'} {obj?.firstName} {obj?.lastName}
            </Typography>
        </DialogHeader>
        <DialogBody>
                <Typography variant="h5" className="text-pink-700 text-left w-full mb-5">
                    Art•Mex Imports Corp
                </Typography>

                <Typography variant="h6" className="text-indigo-700 text-left w-full mb-2">
                    {languaje === 'Esp' ? 'Horario Laboral' : 'Work Schedule'}
                </Typography>
                <div className='flex flex-col lg:flex-row my-5 items-center justify-between gap-3 text-center'>   
                    <Input 
                      label={languaje === 'Esp' ? 'Horario de entrada' : 'Check-in time'}  
                      type='time'
                      value={formSchedule.clockIn} 
                      format="HH:mm:ss"
                      onChange={e => setformSchedule({...formSchedule, clockIn: e.target.value})} 
                    />

                    <Input 
                      label={languaje === 'Esp' ? 'Horario de salida' : 'Check-out time'} 
                      type='time'
                      format="HH:mm:ss"
                      value={formSchedule.clockOut} 
                      onChange={e => setformSchedule({...formSchedule, clockOut: e.target.value})} 
                    />

                    <Button 
                      onClick={() => handlerSetWorkSchedule(obj.id, formSchedule)} 
                      variant="outlined" 
                      className='text-indigo-700 border-indigo-700/80 w-96 text-xs' 
                      color='transparent'
                      disabled={!editedSchedule || !formSchedule.clockIn || !formSchedule.clockOut || isLoading.setWorkSchedule || status.setWorkSchedule !== -1}
                      loading={isLoading.setWorkSchedule}
                      
                    >
                        {languaje === 'Esp' ? 'Guardar' : 'Save'}
                    </Button>
                </div>

                <Typography variant="h6" className="text-indigo-700 text-left w-full mb-2">
                    {languaje === 'Esp' ? 'Horario de Comida' : 'Lunch Hour'} 
                </Typography>

                {
                  !obj?.WorkSchedule
                  && (
                    <Typography variant="small" className="text-pink-700 text-left w-full mb-2">
                        {languaje === 'Esp' ? 'Debes agregar un horario laboral para agregar horario de comida' : 'You must add a work schedule to add lunch hour'}
                    </Typography>
                  )
                }
                <div className='flex flex-col lg:flex-row my-5 items-center justify-between gap-3 text-center'>

                    <Input 
                      label={languaje === 'Esp' ? 'Salida de comida' : 'Lunch out'} 
                      type='time'
                      disabled={!obj?.WorkSchedule}
                      value={formLunchHour?.lunchClockOut} 
                      onChange={e => setFormLunchHour({...formLunchHour, lunchClockOut: e.target.value})}
                    />
                    <Input 
                      label={languaje === 'Esp' ? 'Entrada de comida' : 'Lunch in'} 
                      type='time'
                      disabled={!obj?.WorkSchedule}
                      value={formLunchHour?.lunchClockIn} 
                      onChange={e => setFormLunchHour({...formLunchHour, lunchClockIn: e.target.value})}
                     />

                    <Button 
                        onClick={() => handlerSetLunchHour(obj.id, formLunchHour)} 
                        variant="outlined" 
                        className='text-indigo-700 border-indigo-700/80 w-96 text-xs' 
                        color='transparent'
                        disabled={!editedLunch || !formLunchHour.lunchClockIn || !formLunchHour.lunchClockOut || !obj?.WorkSchedule || isLoading.setLunchHour || status.setLunchHour !== -1}
                        loading={isLoading.setLunchHour}
                      >
                          {languaje === 'Esp' ? 'Guardar' : 'Save'}
                    </Button>
                </div>
                <div className='h-12 w-full flex items-center justify-center'>
                  {msg && <Typography className="text-green-700 text-left w-full mb-2">{msg}</Typography>}
                </div>
        </DialogBody>
        <DialogFooter>
            <Button onClick={handlerOpen} variant="outlined" className='text-pink-700 border-pink-700/80' color='transparent'>
                   {languaje === 'Esp' ? 'Salir' : 'Exit'}
            </Button>
        </DialogFooter>
    </Dialog>
  )
}

UserSchedule.propTypes = {
    open: PropTypes.bool.isRequired,
    handlerOpen: PropTypes.func.isRequired,
    obj: PropTypes.object.isRequired,
}

export default UserSchedule