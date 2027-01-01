import { lazy } from 'react'

export const LoginPage = lazy(() => import('../Login.jsx'))
export const SignupPage = lazy(() => import('../Signup.jsx'))
export const AddPostPage = lazy(() => import('../../pages/AddPost.jsx'))
export const EditPostPage = lazy(() => import('../../pages/EditPost.jsx'))
export const PostPage = lazy(() => import('../../pages/Post.jsx'))
export const AllPostsPage = lazy(() => import('../../pages/AllPosts.jsx'))
