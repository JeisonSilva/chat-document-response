import { Document } from "langchain";
import { CONFIG } from "../exemplo/src/config.ts";
import { HuggingFaceTransformersEmbeddings } from "@langchain/community/embeddings/huggingface_transformers";
export class EmbeddingsTransformers{
    documents: Document[]

    constructor(documents: Document[]){
        this.documents = documents
    }

    async transformes() {
        const embeddings = new HuggingFaceTransformersEmbeddings({
            model: CONFIG.embedding.modelName,
            pretrainedOptions: CONFIG.embedding.pretrainedOptions,
        })

        return await embeddings.embedDocuments(this.documents.map(c => c.pageContent));
    }
}