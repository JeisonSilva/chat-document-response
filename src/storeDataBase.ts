import { Neo4jVectorStore } from "@langchain/community/vectorstores/neo4j_vector";
import { CONFIG } from "../exemplo/src/config.ts";
import { Document } from "langchain";

export class StoreDataBase{
    async addDocuments(embeddings: any, documents: Document[]){
        const vectorStore = await Neo4jVectorStore.fromExistingGraph(embeddings, CONFIG.neo4j)
        await vectorStore.query(`MATCH (n:\`${CONFIG.neo4j.nodeLabel}\`) DETACH DELETE n`)

        for(const [i, doc] of documents.entries()){
            console.log(`Adicionando chunk ${i + 1}/${documents.length}`)
            await vectorStore.addDocuments([doc])
        }

        await vectorStore.close()

    }
}