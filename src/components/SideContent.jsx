import React from 'react'
import Bootcmaps from './Bootcmaps'
import SupportBlogs from './SupportBlogs'

const SideContent = () => {
  return (
    <aside className="flex flex-col  w-full lg:w-3/3">
      <Bootcmaps />
      <SupportBlogs />
    </aside>
  )
}

export default SideContent

