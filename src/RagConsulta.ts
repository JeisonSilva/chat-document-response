import { ChatOpenAI } from "@langchain/openai"
import { HuggingFaceTransformersEmbeddings } from "@langchain/community/embeddings/huggingface_transformers"
import { Neo4jVectorStore } from "@langchain/community/vectorstores/neo4j_vector"
import { CONFIG } from "../exemplo/src/config.ts"

export class RagConsulta {
    private vectorStore: Neo4jVectorStore
    private llm: ChatOpenAI

    private constructor(vectorStore: Neo4jVectorStore, llm: ChatOpenAI) {
        this.vectorStore = vectorStore
        this.llm = llm
    }

    static async create(): Promise<RagConsulta> {
        const embeddings = new HuggingFaceTransformersEmbeddings({
            model: CONFIG.embedding.modelName,
            pretrainedOptions: CONFIG.embedding.pretrainedOptions,
        })

        const vectorStore = await Neo4jVectorStore.fromExistingGraph(embeddings, CONFIG.neo4j)

        const llm = new ChatOpenAI({
            model: CONFIG.openRouter.nlpModel,
            temperature: CONFIG.openRouter.temperature,
            maxRetries: CONFIG.openRouter.maxRetries,
            apiKey: CONFIG.openRouter.apiKey,
            configuration: {
                baseURL: CONFIG.openRouter.url,
                defaultHeaders: CONFIG.openRouter.defaultHeaders,
            },
        })

        return new RagConsulta(vectorStore, llm)
    }

    async consultar(pergunta: string): Promise<string> {
        const documentosRelevantes = await this.vectorStore.similaritySearch(
            pergunta,
            CONFIG.similarity.topK
        )

        const contexto = documentosRelevantes
            .map(doc => doc.pageContent)
            .join("\n\n")

        const resposta = await this.llm.invoke([
            {
                role: "system",
                content: "Você é um assistente que responde perguntas com base no contexto fornecido. Responda apenas com base no contexto. Se não souber, diga que não encontrou a informação.",
            },
            {
                role: "user",
                content: `Contexto:\n${contexto}\n\nPergunta: ${pergunta}`,
            },
        ])

        return resposta.content as string
    }

    async close() {
        await this.vectorStore.close()
    }
}
