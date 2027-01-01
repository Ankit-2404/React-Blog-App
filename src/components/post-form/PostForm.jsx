import React, { useCallback, useEffect } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import Button from '../Button'
import Input from '../Input'
import Select from '../Select'
import RTE from '../RTE'
import appwriteService from "../../appwrite/config"
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function PostForm({ post }) {
  const { register, handleSubmit, setValue, control, getValues } = useForm({
    defaultValues: {
      title: post?.title || '',
      slug: post?.$id || '',
      content: post?.content || '',
      status: post?.status || 'active'
    }
  })

  const navigate = useNavigate()
  const userData = useSelector(state => state.auth.userData)
  const title = useWatch({ control, name: "title" })
  const slugTransform = useCallback((value) => {
    if (value && typeof value === "string") {
      return value
        .trim()
        .toLowerCase()
        .replace(/[^a-zA-Z\d\s]+/g, "-")
        .replace(/\s/g, "-")
    }
    return ""
  }, [])

  useEffect(() => {
    setValue("slug", slugTransform(title), { shouldValidate: true })
  }, [title, slugTransform, setValue])

  const submit = async (data) => {
    const selectedImage = data.image?.[0]
    const uploadedFile = selectedImage
      ? await appwriteService.uploadFile(selectedImage, userData.$id)
      : null

    if (selectedImage && !uploadedFile) return

    const postData = {
      title: data.title,
      slug: data.slug,
      content: data.content,
      featuredImage: uploadedFile?.$id || post?.featuredImage,
      status: data.status,
      userId: userData.$id
    }

    const savedPost = post
      ? await appwriteService.updatePost(post.$id, postData)
      : await appwriteService.createPost(postData)

    if (savedPost) {
      if (uploadedFile && post?.featuredImage) {
        await appwriteService.deleteFile(post.featuredImage)
      }
      navigate(`/post/${savedPost.$id}`)
    } else if (uploadedFile) {
      await appwriteService.deleteFile(uploadedFile.$id)
    }
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
      <div className="w-2/3 px-2">
        <Input
          label="Title :"
          placeholder="Title"
          className="mb-4"
          {...register("title", { required: true })}
        />
        <Input
          label="Slug :"
          placeholder="Slug"
          className="mb-4"
          {...register("slug", { required: true })}
          onInput={(event) => {
            setValue("slug", slugTransform(event.currentTarget.value), { shouldValidate: true })
          }}
        />
        <RTE label="Content :" name="content" control={control} defaultValue={getValues("content")} />
      </div>
      <div className="w-1/3 px-2">
        <Input
          label="Featured Image :"
          type="file"
          className="mb-4"
          accept="image/png, image/jpg, image/jpeg, image/gif"
          {...register("image", { required: !post })}
        />
        {post && (
          <div className="w-full mb-4">
            <img
              src={appwriteService.getFileView(post.featuredImage)}
              alt={post.title}
              className="rounded-lg"
            />
          </div>
        )}
        <Select
          options={["active", "inactive"]}
          label="Status"
          className="mb-4"
          {...register("status", { required: true })}
        />
        <Button type="submit" bgColor={post ? "bg-green-500" : undefined} className="w-full">
          {post ? "Update" : "Submit"}
        </Button>
      </div>
    </form>
  )
}
