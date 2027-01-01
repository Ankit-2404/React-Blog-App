import { useEffect, useState } from 'react'
import { Query } from 'appwrite'
import { useSelector } from 'react-redux'
import appwriteService from '../appwrite/config'
import CTASection from '../components/home/CTASection'
import FeaturedStories from '../components/home/FeaturedStories'
import HeroSection from '../components/home/HeroSection'
import LatestStories from '../components/home/LatestStories'
import TopicSection from '../components/home/TopicSection'

const PAGE_SIZE = 9

function Home() {
  const [posts, setPosts] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)
  const [moreError, setMoreError] = useState(false)
  const [retryCount, setRetryCount] = useState(0)
  const authStatus = useSelector((state) => state.auth.status)
  const writeHref = authStatus ? '/add-post' : '/login'

  useEffect(() => {
    let cancelled = false

    appwriteService.getPosts([
      Query.equal('status', 'active'),
      Query.orderDesc('$createdAt'),
      Query.limit(PAGE_SIZE),
    ]).then((result) => {
      if (cancelled) return

      if (result) {
        setPosts(result.documents)
        setTotal(result.total)
      } else {
        setPosts([])
        setTotal(0)
        setError(true)
      }
    }).finally(() => {
      if (!cancelled) setLoading(false)
    })

    return () => {
      cancelled = true
    }
  }, [retryCount])

  const loadMore = async () => {
    if (loadingMore) return

    setLoadingMore(true)
    setMoreError(false)
    const result = await appwriteService.getPosts([
      Query.equal('status', 'active'),
      Query.orderDesc('$createdAt'),
      Query.limit(PAGE_SIZE),
      Query.offset(posts.length),
    ])

    if (result) {
      setPosts((currentPosts) => [...currentPosts, ...result.documents])
      setTotal(result.total)
    } else {
      setMoreError(true)
    }
    setLoadingMore(false)
  }

  return (
    <div className="overflow-hidden bg-[#F8F5F1] text-slate-900 dark:bg-[#090909] dark:text-[#F4F1F5]">
      <HeroSection writeHref={writeHref} />
      <TopicSection />
      <FeaturedStories posts={posts.slice(0, 3)} loading={loading} error={error} writeHref={writeHref} />
      <LatestStories
        posts={posts}
        loading={loading}
        error={error}
        hasMore={posts.length < total}
        loadingMore={loadingMore}
        moreError={moreError}
        onLoadMore={loadMore}
        onRetry={() => {
          setLoading(true)
          setError(false)
          setRetryCount((count) => count + 1)
        }}
        writeHref={writeHref}
      />
      <CTASection writeHref={writeHref} />
    </div>
  )
}

export default Home
