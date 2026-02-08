import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import Select from 'react-select'

export  const SetColor = ({error,success}) =>{
    if(error) return 'rgb(240, 82, 82)';
    if(success) return 'rgb(14, 159, 110)';
    return 'gray';
}

export default function ReactSelectList({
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
    target,
    listName,
    index,
    toReplace = '',
    error = false,
    success = false
}) {

    const selectStyle = useSelector(state => state.selectStyle);
    const languaje = useSelector(state => state.languaje);

    const [cookOptions, setCookOptions] = useState([]);
    const [selected, setSelected] = useState('');

    useEffect(()=>{
        const newConfig = options.map((el) => ({
            value:el[optionValue],
            label: toReplace ?
            el[optionLabel].replaceAll(toReplace,' '):
            el[optionLabel]
        }))
        setCookOptions(newConfig);
    },[options])

    useEffect(()=>{
        if(!selected.value || !form?.[listName]) return;
        
        let newList = form[listName];

        newList[index] = {
            ...newList[index],
            [target]:selected?.value
        }

        let newConfig = {...form,
            [listName]:newList
        }

        setForm(newConfig)
    },[selected])

  return (
        <Select
        styles={{
            control: (baseStyles, state) => ({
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
