import React from 'react'

const MainHeader = () => {
  return (
    <header className='header-banner'>
        <div className='overlay'></div>
        <div className='animated-texts overlay-content text-center'>
            <h1>
              Welcome to <span className='tridel-color'> Tridel - Environmental Monitoring & Surveying Product Portal</span>
            </h1>
            <h4>Transforming environmental data into intelligent, actionable solutions.</h4>
        </div>
    </header>
  )
}

export default MainHeader