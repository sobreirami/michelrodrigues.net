import React from 'react'
import Head from 'next/head'
import { LayoutGroup } from 'framer-motion'
import Base from '../layouts/Base'
import FeaturedProject from '../components/FeaturedProject'
import { FeaturedProjects } from '../components/FeaturedProjects'
import stripHtml from '../lib/strip-html'
import items from '../data/projects'

export async function getStaticProps() {
  const meta = {
    title: 'Projetos // Michel Rodrigues',
    tagline: 'Trabalho. Hobby. Open Source.',
    image: '/static/images/projects-bw.jpg',
    primaryColor: 'green',
    secondaryColor: 'purple',
  }

  return { props: meta }
}

function Projects(props) {
  const renderFeatured = () => {
    const featured = ['Abelhas do Brasil', 'Colmeia Feliz', 'Simplus Pay']

    return items
      .map(item => {
        return item.projects.filter(project => featured.includes(project.title))
      })
      .filter(item => {
        if (item.length > 0) {
          return item
        }
      })
      .flat()
      .map((item, index) => {
        return <FeaturedProject key={index} project={item} />
      })
  }

  const renderAll = () => {
    return items.map((item, index) => {
      return (
        <div key={index}>
          <h3>{item.year}</h3>
          <ul>
            {item.projects.map((project, pIndex) => {
              return <ProjectItem key={pIndex} project={project} />
            })}
          </ul>
        </div>
      )
    })
  }

  const getTotalProjects = () => {
    let total = 0

    for (let i = 0; i < items.length; i++) {
      total = total + items[i].projects.length
    }

    return total
  }

  const { title, image } = props
  const description = `Aqui você irá encontrar sites, aplicativos e bibliotecas que criei ou ajudei a desenvolver.`

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta content={title} property="og:title" />
        <meta content={stripHtml(description)} name="description" />
        <meta content={stripHtml(description)} property="og:description" />
        <meta
          content="https://michelrodrigues.net/projects"
          property="og:url"
        />
        <meta
          content={`https://michelrodrigues.net${image}`}
          property="og:image"
        />
      </Head>

      <LayoutGroup>
        <p dangerouslySetInnerHTML={{ __html: description }} />

        <h2>Destaques</h2>
        <FeaturedProjects>{renderFeatured()}</FeaturedProjects>

        <h2>Todos</h2>
        {renderAll()}
      </LayoutGroup>
    </>
  )
}

function ProjectItem(props) {
  const { project } = props

  return (
    <li>
      <a href={project.url} target="_blank">
        {project.title}
      </a>
      {project.playStoreUrl && (
        <>
          {' • '}
          <a href={project.playStoreUrl} target="_blank">
            Google Play
          </a>
        </>
      )}
      {project.githubUrl && (
        <>
          {' • '}
          <a href={project.githubUrl} target="_blank">
            GitHub
          </a>
        </>
      )}
    </li>
  )
}

Projects.Layout = Base

export default Projects
