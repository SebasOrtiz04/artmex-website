import ChecksView from '@/sections/users/views/ChecksView'
import Metatitle from '@/widgets/layout/metatitle'
import React from 'react'

const Checks = () => {
  return (
    <>
      <Metatitle subtitle="Administrador de Asistencia" />
      <ChecksView/>
    </>
  )
}

export default Checks