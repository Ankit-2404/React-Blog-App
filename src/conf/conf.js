// We created  this file because environment variable aasani se load ho jaye har jagah inta import.meta.env.VITE_APPWRITE_ENDPOINT_URL lamba-lamba na likhna pade

const requiredEnv = (value, name) => {
    if (typeof value !== "string" || !value.trim()) {
        throw new Error(`Missing required environment variable: ${name}`)
    }
    return value.trim()
}

const conf = {
    appwriteUrl: requiredEnv(import.meta.env.VITE_APPWRITE_ENDPOINT_URL, "VITE_APPWRITE_ENDPOINT_URL"),
    appwriteProjectId: requiredEnv(import.meta.env.VITE_APPWRITE_PROJECT_ID, "VITE_APPWRITE_PROJECT_ID"),
    appwriteDatabaseId: requiredEnv(import.meta.env.VITE_APPWRITE_DATABASE_ID, "VITE_APPWRITE_DATABASE_ID"),
    appwriteBucketId: requiredEnv(import.meta.env.VITE_APPWRITE_BUCKET_ID, "VITE_APPWRITE_BUCKET_ID"),
    appwriteCollectionId: requiredEnv(import.meta.env.VITE_APPWRITE_COLLECTION_ID, "VITE_APPWRITE_COLLECTION_ID")
}


export default conf