import React from 'react'

const TimeLine = ({ data }) => {
    return (
        <li className="timeline-item">
            <h4 className="h4 timeline-item-title">{data?.title}</h4>
            <span>{data?.time}</span>
            <p className="timeline-text">{data?.description}</p>
        </li>)
}

export default TimeLine
