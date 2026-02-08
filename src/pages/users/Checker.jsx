import CheckerView from '@/sections/users/views/CheckerView'
import Metatitle from '@/widgets/layout/metatitle'
import React from 'react'

const Checker = () => {
  return (
    <>
      <Metatitle subtitle="Checador de Asistencia" />
      <CheckerView/>
    </>
  )
}

export default Checker