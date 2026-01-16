import React from 'react'
import MyImage from '../../assets/my-avatar.png'
import InfoTiles from '../info-tiles/InfoTiles'

const Sidebar = () => {
  const infoData =
    [
      { icon: 'mail-outline', title: 'Email', link: 'richard@example.com' },
      { icon: 'phone-portrait-outline', title: 'Phone', link: '+1 (213) 352-2795' },
      { icon: 'calendar-outline', title: 'Birthday', link: 'June 23, 1982' },
      { icon: 'location-outline', title: 'Location', link: 'Sacramento, California, USA' }
    ]

  return (
    <aside className="sidebar" data-sidebar>

      <div className="sidebar-info">

        <figure className="avatar-box">
          <img src={MyImage} alt="Richard hanrick" width="80" />
        </figure>

        <div className="info-content">
          <h1 className="name" title="Richard hanrick">Richard hanrick</h1>

          <p className="title">Web developer</p>
        </div>

        <button className="info_more-btn" data-sidebar-btn>
          <span>Show Contacts</span>

          <ion-icon name="chevron-down"></ion-icon>
        </button>

      </div>

      <div className="sidebar-info_more">

        <div className="separator"></div>

        <ul className="contacts-list">
          {
            infoData.map((item, index) => {
              return <InfoTiles data={item} key={index} />
            })
          }
        </ul>

        <div className="separator"></div>

        <ul className="social-list">

          <li className="social-item">
            <a href="#" className="social-link">
              <ion-icon name="logo-facebook"></ion-icon>
            </a>
          </li>

          <li className="social-item">
            <a href="#" className="social-link">
              <ion-icon name="logo-twitter"></ion-icon>
            </a>
          </li>

          <li className="social-item">
            <a href="#" className="social-link">
              <ion-icon name="logo-instagram"></ion-icon>
            </a>
          </li>

        </ul>

      </div>

    </aside>
  )
}

export default Sidebar
