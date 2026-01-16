import React from 'react'

const BlogCard = ({data}) => {
  return (
    <li className="blog-post-item">
      <a href="#">

        <figure className="blog-banner-box">
          <img src={data?.img} alt="Design conferences in 2022" loading="lazy" />
        </figure>

        <div className="blog-content">

          <div className="blog-meta">
            <p className="blog-category">{data?.catogery}</p>

            <span className="dot"></span>

            <time datetime="2022-02-23">{data?.date}</time>
          </div>

          <h3 className="h3 blog-item-title">{data?.title}</h3>

          <p className="blog-text">
            {data?.description}
          </p>

        </div>

      </a>
    </li>
  )
}

export default BlogCard
