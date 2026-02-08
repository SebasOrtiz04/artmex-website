import CreateUserView from '@/sections/users/views/CreateUserView'
import Metatitle from '@/widgets/layout/metatitle'
import React from 'react'

const Usuario = () => {
  return (
    <>
      <Metatitle  subtitle="Crear Usuario" />
      <CreateUserView/>
    </>
  )
}

export default Usuario