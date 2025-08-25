import config from "../config/config";
import { Client, ID, Databases, Storage, Query } from "appwrite";

export class Service{
    client = new Client();
    databases;
    storage;
    constructor(){
        this.client
            .setEndpoint(config.appWriteUrl) 
            .setProject(config.appWriteProjectId);
            this.databases = new Databases(this.client);
            this.storage = new Storage(this.client);
    }

    async createPost({title, slug, content, featuredImage,
        status, userId}){
            try {
                return await this.databases.createDocument(
                    config.appWriteDbId,
                    config.appWriteCollectionId,
                    slug,
                    {
                        title,
                        content,
                        featuredImage,
                        status,
                        userId
                    }
                )
            } catch (error) {
                console.log(error)
            }
        }

    async updatePost(slug, {title, content, featuredImage,
        status}){
            try {
                return await this.databases.updateDocument(
                    config.appWriteDbId,
                    config.appWriteCollectionId,
                    slug,
                    {
                        title,
                        content,
                        status,
                        featuredImage
                    }
                )
            } catch (error) {
                console.log(error)
            }
    }

    async deletePost(slug){
        try {
            await this.databases.deleteDocument(
                config.appWriteDbId,
                config.appWriteCollectionId,
                slug
            )
            return true
        } catch (error) {
            console.log(error)
            return false
        }
    }

    async getPost(slug){
        try {
            return await this.databases.getDocument(
                config.appWriteDbId,
                config.appWriteCollectionId,
                slug
            )             
        } catch (error) {
            console.log(error)
        }
    }

    async getPosts(){
        try {
            return await this.databases.listDocuments(
                config.appWriteDbId,
                config.appWriteCollectionId,
                [
                    Query.equal("status", "active")
                ]
            )
        } catch (error) {
            console.log(error)
        }
    }

    //file upload services 
    async uploadFile(file){
        try {
            return await this.storage.createFile(
                config.appWriteBuckedId,
                ID.unique(),
                file
            )
        } catch (error) {
            console.log(error)
        }
    }

    async deleteFile(fileId){
        try {
            await this.storage.deleteFile(
                config.appWriteBuckedId,
                fileId
            )
            return true
        } catch (error) {
            console.log(error)
            return false
        }
    }

    getFilePreview(fileId){
        return this.storage.getFilePreview(
            config.appWriteBuckedId,
            fileId
        )
    }
}

const service = new Service()
export default service;