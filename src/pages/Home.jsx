import React, {useEffect, useState} from 'react'
import appwriteService from "../appwrite/config";
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import {Button, Container, PostCard} from '../components'

function Home() {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const authStatus = useSelector((state) => state.auth.status)

    useEffect(() => {
        appwriteService.getPosts().then((posts) => {
            if (posts) {
                setPosts(posts.documents)
            }
        }).finally(() => setLoading(false))
    }, [])

    if (loading) {
        return (
            <div className="w-full py-8 mt-4 text-center">
                <Container>
                    <p className="text-lg">Loading posts...</p>
                </Container>
            </div>
        )
    }

    if (posts.length === 0) {
        return (
            <div className="w-full py-8 mt-4 text-center">
                <Container>
                    <div className="flex flex-wrap">
                        <div className="p-2 w-full">
                            <h1 className="text-2xl font-bold">
                                {authStatus ? "No posts yet" : "No posts to read yet"}
                            </h1>
                            <p className="mt-2 text-gray-600 dark:text-slate-300">
                                {authStatus
                                    ? "Be the first to share a blog with the community."
                                    : "Sign in to create and share the first blog."}
                            </p>
                            <Link to={authStatus ? "/add-post" : "/login"} className="mt-4 inline-block">
                                <Button type="button">
                                    {authStatus ? "Create your first post" : "Sign in"}
                                </Button>
                            </Link>
                        </div>
                    </div>
                </Container>
            </div>
        )
    }
    return (
        <div className='w-full py-8'>
            <Container>
                <div className='flex flex-wrap'>
                    {posts.map((post) => (
                        <div key={post.$id} className='p-2 w-1/4'>
                            <PostCard {...post} />
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default Home