import React from 'react'
import assets from '../assets/assets'
import Title from './Title'
import ServiceCard from './ServiceCard'

const Services = () => { 


  const servicesData = [
    { 
      title: 'International Payments', 
      description: 'We empower individuals and businesses to make cross-border payments regardless of their locations.',
      icon: assets.ads_icon
    },
    { 
      title: 'Currency Conversion', 
      description: 'We help individuals and businesses convert their local currencies into US Dollars easily with just a few clicks.',
      icon: assets.marketing_icon
    },
    { 
      title: 'Virtual Cards Rental', 
      description: 'With our platform, you can rent a dollar virtual card at a fraction of the cost.',
      icon: assets.ads_icon
    },
    { 
      title: 'Multi-Card Ownership', 
      description: 'We give you the opportunity to own and use multiple virtual payment cards for endless shopping possibilities.',
      icon: assets.social_icon
    },

  ]

  return (
    <div id='services' className='relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'>
     
      <img src={assets.bgImage2} alt="" className='absolute -top-[110px] -left-[70px] -z-[1] dark:hidden'/>

      <Title title='What we do' desc='We built the perfect app that helps you transact online easily'/> 


        <div className='flex flex-col md:grid grid-cols-2'> 
            {servicesData.map((service, index)=> (
                <ServiceCard key={index} service={service} index={index}/>
            ))}
        </div>

    </div>
  )
}

export default Services
