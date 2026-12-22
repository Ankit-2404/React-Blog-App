import conf from "../conf.js";
import {Client, ID, Databases, storage, Query} from "appwrite"

// creating the class because Instead of writing Appwrite connection code repeatedly in different components, you create one central class.
export class Service{
    client = new Client()    //The Client class is responsible for configuring the connection to your Appwrite server.that you'll use to communicate with Appwrite.
    databases;
    bucket;                  //In Appwrite Storage, files are organized into buckets. A bucket is a container where you can store uploaded files, such as blog images.
    constructor(){
        this.client
        .setEndpoint(conf.appwriteUrl)
        .setProject(conf.appwriteProjectId)
        this.databases = new Databases(this.client)
        this.bucket =  new Storage(this.client)
    }
    async createPost({title, slug, content, featuredImage, status, userId}) {
        try {
            return await this.databases.createDocument(
            conf.appwriteDatabaseId,
            conf.appwriteCollectionId,
            slug,
            { title, content, featuredImage, status, userId }
        )
        } catch (error) {
            console.log("Appwrite Service :: createPost :: error", error)
        }
    }
    async updatePost(slug,{title, content, featuredImage,status}){
        try {
            return await this.databases.updateDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug,
                {
                    title,
                    content,
                    featuredImage,
                    status,
                }
            )
        } catch (error) {
            console.log("Appwrite service :: updatePost :: error", error)
        }
    }
    async deletePost(slug){
        try {
            await this.databases.deleteDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            )
            return true
        } catch (error) {
            console.log("Appwrite service :: deletePost :: error", error);
            return false
            
        }
    }
    async getPost(slug){
        try {
            return await this.databases.getDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            )
        } catch (error) {
            console.log("Appwrite service :: getPost :: error", error);
            return false
        }
    }
}

const service = new Service()
export default service
