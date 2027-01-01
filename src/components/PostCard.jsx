import React from 'react'
import appwriteService from "../appwrite/config"
import {Link} from 'react-router-dom'

function PostCard({$id, title, featuredImage}) {
  return (
     <Link to={`/post/${$id}`} className="group block h-full rounded-xl transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#792449] focus-visible:ring-offset-2 dark:focus-visible:ring-[#E8C58A]">
        <div className='flex h-full w-full flex-col rounded-xl bg-gray-100 p-4 shadow-sm transition-shadow duration-200 group-hover:shadow-lg dark:bg-[#181818]'>
            <div className='mb-4 aspect-square w-full overflow-hidden rounded-xl'>
                <img src={appwriteService.getFileView(featuredImage)} alt={title}
                className='h-full w-full object-cover transition-transform duration-300 group-hover:scale-105' />

            </div>
            <h2
            className='line-clamp-2 min-h-14 text-xl font-bold'
            >{title}</h2>
        </div>
    </Link>
  )
}

export default PostCard
