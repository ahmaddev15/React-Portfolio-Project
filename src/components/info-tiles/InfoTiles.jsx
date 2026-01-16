import React from 'react'

const InfoTiles = ({data}) => {
  return (
    <li className="contact-item">

      <div className="icon-box">
        <ion-icon name={data?.icon}></ion-icon>
      </div>

      <div className="contact-info">
        <p className="contact-title">{data?.title}</p>

        <a href="mailto:richard@example.com" className="contact-link">{data?.link}</a>
      </div>

    </li>
  )
}

export default InfoTiles
