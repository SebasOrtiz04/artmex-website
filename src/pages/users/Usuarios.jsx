import UsersView from '@/sections/users/views/UsersView'
import Metatitle from '@/widgets/layout/metatitle'
import React from 'react'

const Usuarios = () => {
  return (
    <>
      <Metatitle subtitle="Usuarios" />
      <UsersView/>
    </>
  )
}

export default Usuarios