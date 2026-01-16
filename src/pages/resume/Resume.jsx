import React from 'react'
import ProgressBar from '../../components/progress-bar/ProgressBar'
import TimeLine from '../../components/timeline/TimeLine'

const Resume = () => {

  const progressData = [
    { title: 'Web Design', percentage: '80' },
    { title: 'Graphic Design', percentage: '70' },
    { title: 'Branding', percentage: '90' },
    { title: 'WordPress', percentage: '50' }
  ]

  const educationTimelineData = [
    { title: 'University school of the arts', time: '2007 — 2008', description: 'Nemo enims ipsam voluptatem, blanditiis praesentium voluptum delenit atque corrupti, quos dolores et quas molestias exceptur.' },
    { title: 'New york academy of art', time: '2006 — 2007', description: 'Ratione voluptatem sequi nesciunt, facere quisquams facere menda ossimus, omnis voluptas assumenda est omnis..' },
    { title: 'High school of art and design', time: '2002 — 2004', description: 'Duis aute irure dolor in reprehenderit in voluptate, quila voluptas mag odit aut fugit, sed consequuntur magni dolores eos.' }
  ]

  const experienceTimelineData = [
    { title: 'Creative director', time: '2015 — Present', description: 'Nemo enims ipsam voluptatem, blanditiis praesentium voluptum delenit atque corrupti, quos dolores et quas molestias exceptur.' },
    { title: 'Art director', time: '2013 — 2015', description: 'Nemo enims ipsam voluptatem, blanditiis praesentium voluptum delenit atque corrupti, quos dolores et quas molestias exceptur.' },
    { title: 'Web designer', time: '2010 — 2013', description: 'Nemo enims ipsam voluptatem, blanditiis praesentium voluptum delenit atque corrupti, quos dolores et quas molestias exceptur.' },
  ]

  return (
    <article className="resume active" data-page="resume">

      <header>
        <h2 className="h2 article-title">Resume</h2>
      </header>

      <section className="timeline">

        <div className="title-wrapper">
          <div className="icon-box">
            <ion-icon name="book-outline"></ion-icon>
          </div>

          <h3 className="h3">Education</h3>
        </div>

        <ol className="timeline-list">

          {
            educationTimelineData.map((item, index) => {
              return <TimeLine data={item} key={index} />
            })
          }

        </ol>

      </section>

      <section className="timeline">

        <div className="title-wrapper">
          <div className="icon-box">
            <ion-icon name="book-outline"></ion-icon>
          </div>

          <h3 className="h3">Experience</h3>
        </div>

        <ol className="timeline-list">

          {experienceTimelineData.map((item,index)=>{
            return <TimeLine data={item} key={index} />
          })}

        </ol>

      </section>

      <section className="skill">

        <h3 className="h3 skills-title">My skills</h3>

        <ul className="skills-list content-card">

          {
            progressData.map((item, index) => {
              return <ProgressBar data={item} key={index} />
            })
          }




        </ul >

      </section >

    </article >
  )
}

export default Resume
