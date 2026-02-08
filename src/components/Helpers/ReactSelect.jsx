import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import Select from 'react-select';
import { SetColor } from './ReactSelectList';

export default function ReactSelect({
    options=[],
    optionValue='id',
    optionLabel='name',
    placeholder={
        en:'Options',
        es:'Opciones'
    },
    noOptionMessage={
        en:'No Options',
        es:'No hay opciones disponibles'
    },
    form,
    setForm,
    customSet,
    target,
    error = false,
    success = false
}) {

    const selectStyle = useSelector(state => state.selectStyle);
    const languaje = useSelector(state => state.languaje);

    const [cookOptions, setCookOptions] = useState([]);
    const [selected, setSelected] = useState('');

    useEffect(()=>{
        const newConfig = options.map((el) => ({value:el[optionValue],label:el[optionLabel]}))
        setCookOptions(newConfig);
    },[options])

    useEffect(()=>{
        // if(!selected.value) return;
        const newConfig = {...form,[target]:selected.value}

        if(customSet) {
          customSet(selected.value)
          return
        };
        
        setForm(newConfig)
    },[selected])

  return (
        <Select 
        styles={{
            control: (baseStyles) => ({
              ...baseStyles,
              borderColor: SetColor({error:error,success:success}),
            }),
          }} 
        options={cookOptions} 
        className={selectStyle} 
        value={selected}
        onChange={e => setSelected(e)} 
        placeholder={languaje.value === 'En' ? placeholder?.en : placeholder.es}
        noOptionsMessage={() => {languaje.value === 'En' ? noOptionMessage?.en : noOptionMessage.es}}
        />
  )
}

ReactSelect.propTypes = {
    //Se las deja comentadas para evitar errores de compilación en listas dinámicas y valores seteados en el componente cuando es default (dispara errores de validación de propTypes) aun que no exista error por que javascript lo arregla
    options: PropTypes.array.isRequired,
    optionValue: PropTypes.string.isRequired,
    optionLabel: PropTypes.string.isRequired,
    placeholder: PropTypes.object.isRequired,
    noOptionMessage: PropTypes.object.isRequired,
    form: PropTypes.object.isRequired,
    setForm: PropTypes.func.isRequired,
    customSet: PropTypes.func,
    target: PropTypes.string.isRequired,
    error: PropTypes.bool.isRequired,
    success: PropTypes.bool.isRequired,
}