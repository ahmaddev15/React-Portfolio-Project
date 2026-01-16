import React from 'react'
import BlogCard from '../../components/cards/BlogCard'
import { blogCardsData } from '../../constants/cardsData'

const Blog = () => {
  return (
    <article className="blog active" data-page="blog">

      <header>
        <h2 className="h2 article-title">Blog</h2>
      </header>

      <section className="blog-posts">

        <ul className="blog-posts-list">
          {
            blogCardsData.map((items, index) => {
              return <BlogCard data={items} key={index} />
            })
          }
        </ul>

      </section>

    </article>
  )
}

export default Blog
