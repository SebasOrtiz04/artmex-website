import { actionTypes } from '@/redux/constants/action-types';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Select from 'react-select';

export default function LanguajeSelector() {

    const dispatch = useDispatch();

    const selectStyle = useSelector(state => state.selectStyle)

    const [idioma, setIdioma] = useState(() => {
        const storedState = localStorage.getItem('idioma');
        return storedState ? JSON.parse(storedState) : { value: "Esp", label: "Esp" };
    });

    useEffect(() => {
        localStorage.setItem('idioma', JSON.stringify(idioma));
        dispatch({ type: actionTypes.SET_LANGUAJE, payload: idioma })
    }, [idioma]);

    useEffect(() => {
        const storedState = localStorage.getItem('idioma');
        if (!storedState) return;
        setIdioma(JSON.parse(storedState));
        dispatch({ type: actionTypes.SET_LANGUAJE, payload: JSON.parse(storedState) })

    }, []);

    const handleIdioma = selected => setIdioma(selected);

    return (
        <div className="w-24">
            <Select
                options={[{ value: "Esp", label: "Esp" }, { value: "En", label: "En" }]}
                className={`${selectStyle}`}
                placeholder=""
                onChange={handleIdioma}
                styles={{
                    control: (baseStyles, state) => ({
                        ...baseStyles,
                        borderColor: state.isFocused ? '#1a237e' : '#1a237e',
                    }),
                }}
                value={idioma}
            />
        </div>
    )
}
