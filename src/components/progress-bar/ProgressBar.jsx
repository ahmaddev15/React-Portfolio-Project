import React from 'react'

const ProgressBar = ({ data }) => {
  return (
    <li>
      <div className="title-wrapper">
        <h5 className="h5">{data?.title}</h5>
        <data value={data?.percentage + '%'}>{data?.percentage + '%'}</data>
      </div>

      <div className="skill-progress-bg">
        <div className="skill-progress-fill" style={{ width: `${data?.percentage}%` }}></div>
      </div>

    </li >
  )
}

export default ProgressBar
