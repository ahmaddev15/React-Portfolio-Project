import React from 'react'
import Logo from '../../assets/logo-1-color.png'
const ClientLogo = ({data}) => {
  return (
    <li className="clients-item">
      <a href="#">
        <img src={data} alt="client logo" />
      </a>
    </li>
  )
}

export default ClientLogo
