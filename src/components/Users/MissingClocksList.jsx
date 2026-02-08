import { GetMissingClocks } from '@/redux/actions/users/userActions';
import { Chip, Typography } from '@material-tailwind/react';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import AproveMissingClockDialog from './AproveMissingClockDialog';
import MissingClocksLoader from './MissingClocksLoader';

const MissingClocksList = () => {

    const dispatch = useDispatch();

    const languaje = useSelector(state => state.languaje)
    const { missingClocks, isLoading } = useSelector(state => state.userControl)
    const [ready, setReady] = useState(false);

    const [openAproveDialog, setOpenAproveDialog] = useState(false);
    const [selectedAttendance, setSelectedAttendance] = useState(null);

    useEffect(() => {
        setReady(true);
        return () => setReady(false);
    }, [])

    useEffect(() => {
        if (!ready) return;
        dispatch(GetMissingClocks())
    }, [ready])

    const handleChip = index => {
        setSelectedAttendance(missingClocks[index]);
        setOpenAproveDialog(true);
    }

    return (
        <div className='w-full overflow-x-scroll py-4'  >
            <AproveMissingClockDialog open={openAproveDialog} setOpen={() => setOpenAproveDialog(false)} attendance={selectedAttendance} />
            <Typography variant="h6" className="text-indigo-900 text-left w-full mb-2">
                {languaje.value === "En" ? "Pending Clocks" : "Horarios inconclusos:"}
            </Typography>
            {
                isLoading.getMissingClocks
                    ? <MissingClocksLoader />
                    : (
                        <div className='flex gap-5' >
                            {
                                missingClocks.map(({ User, date }, key) => (
                                    <Chip
                                        key={key}
                                        value={`${date} | ${User?.firstName} ${User?.lastName}`}
                                        className='cursor-pointer bg-indigo-900'
                                        onClick={() => handleChip(key)}
                                    />
                                ))
                            }
                        </div>
                    )


            }
        </div>
    )
}

export default MissingClocksList