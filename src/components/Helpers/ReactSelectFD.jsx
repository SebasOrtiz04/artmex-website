import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import Select from 'react-select'

export default function ReactSelectFD({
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
    formData,
    setFormData,
    target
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
        if(!selected.value || !formData) return;
        handleSelect(selected?.value);
    },[selected])

    const handleSelect = e => {
      
        const newFormData = new FormData(); // Crear una nueva instancia de FormData
  
        // Iterar sobre las entradas de la instancia original
        for (const [nombre, valor] of formData.entries()) {
          // Agregar las entradas a la nueva instancia
          newFormData.append(nombre,valor);
        }
  
        newFormData.delete(target); // Eliminar el valor existente si ya existe
        newFormData.append(target, e); // Agregar los datos al FormData

        setFormData(newFormData); // Actualizar el estado con el nuevo FormData
    };

  return (
        <Select 
        options={cookOptions} 
        className={selectStyle} 
        value={selected}
        onChange={e => setSelected(e)} 
        placeholder={languaje.value === 'En' ? placeholder?.en : placeholder.es}
        noOptionsMessage={() => {languaje.value === 'En' ? noOptionMessage?.en : noOptionMessage.es}}
        />
  )
}
