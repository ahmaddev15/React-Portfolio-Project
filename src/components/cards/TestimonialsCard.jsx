import React from 'react'

const TestimonialsCard = ({data}) => {
  return (
    <li className="testimonials-item">
      <div className="content-card" data-testimonials-item>

        <figure className="testimonials-avatar-box">
          <img src={data?.img} alt="Daniel lewis" width="60" data-testimonials-avatar />
        </figure>

        <h4 className="h4 testimonials-item-title" data-testimonials-title>{data?.name}</h4>

        <div className="testimonials-text" data-testimonials-text>
          <p>
            Richard was hired to create a corporate identity. We were very pleased with the work done. She has a
            lot of experience
            and is very concerned about the needs of client. Lorem ipsum dolor sit amet, ullamcous cididt
            consectetur adipiscing
            elit, seds do et eiusmod tempor incididunt ut laborels dolore magnarels alia.
          </p>
        </div>

      </div>
    </li>
  )
}

export default TestimonialsCard
