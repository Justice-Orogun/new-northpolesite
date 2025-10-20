import React, { useState } from 'react'
import Title from './Title'
import assets from '../assets/assets'

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    
  }

  return (
    <div id='contact-us' className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'> 
      <Title title='Talk to us' desc='Looking to make enquiries about our projects and services? We are here for you' />

      <form onSubmit={handleSubmit} className='grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full'>

        <div> 
          <p className='mb-2 text-sm font-medium'>Your name</p> 
          <div className='flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800'> 
            <img src={assets.person_icon} alt="" className='w-5 h-5 my-auto'/>
            <input 
              type='text' 
              name='name'
              value={formData.name}
              onChange={handleChange}
              placeholder='Enter your name' 
              className='w-full p-3 text-sm outline-none bg-transparent'
              required
            />
          </div>
        </div>

        <div> 
          <p className='mb-2 text-sm font-medium'>Your email</p> 
          <div className='flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800'> 
            <img src={assets.email_icon} alt="" className='w-5 h-5 my-auto'/>
            <input 
              type='email' 
              name='email'
              value={formData.email}
              onChange={handleChange}
              placeholder='Enter your email' 
              className='w-full p-3 text-sm outline-none bg-transparent'
              required
            />
          </div>
        </div>

        <div> 
          <p className='mb-2 text-sm font-medium'>Phone number</p> 
          <div className='flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800'> 
            <img src={assets.phone_icon} alt="" className='w-5 h-5 my-auto'/>
            <input 
              type='tel' 
              name='phone'
              value={formData.phone}
              onChange={handleChange}
              placeholder='Enter your phone number' 
              className='w-full p-3 text-sm outline-none bg-transparent'
            />
          </div>
        </div>

        <div> 
          <p className='mb-2 text-sm font-medium'>Subject</p> 
          <div className='flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800'> 
            <img src={assets.subject_icon} alt="" className='w-5 h-5 my-auto'/>
            <input 
              type='text' 
              name='subject'
              value={formData.subject}
              onChange={handleChange}
              placeholder='Enter subject' 
              className='w-full p-3 text-sm outline-none bg-transparent'
              required
            />
          </div>
        </div>

        <div className='sm:col-span-2'> 
          <p className='mb-2 text-sm font-medium'>Your message</p> 
          <div className='flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800'> 
            <img src={assets.message_icon} alt="" className='w-5 h-5 mt-3'/>
            <textarea 
              name='message'
              value={formData.message}
              onChange={handleChange}
              placeholder='Enter your message' 
              className='w-full p-3 text-sm outline-none bg-transparent resize-none'
              rows='5'
              required
            />
          </div>
        </div>

        <div className='sm:col-span-2'>
          <button 
            type='submit'
            className='w-full sm:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-300'
          >
            Send Message
          </button>
        </div>

      </form>
    </div>
  )
}

export default ContactUs