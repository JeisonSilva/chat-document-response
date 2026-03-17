import { HuggingFaceTransformersEmbeddings } from "@langchain/community/embeddings/huggingface_transformers"
import { LeitorPdfLoader } from "./LeitorPdfLoader.ts"
import { ProcessadorDadosLlm } from "./ProcessadorDadosLlm.ts"
import { CONFIG } from "../exemplo/src/config.ts"
import { StoreDataBase } from "./storeDataBase.ts"

const processadorDadosLLM = new ProcessadorDadosLlm(new LeitorPdfLoader())
const chunks = await processadorDadosLLM.processarDadosPdf()

const embeddings = new HuggingFaceTransformersEmbeddings({
    model: CONFIG.embedding.modelName,
    pretrainedOptions: CONFIG.embedding.pretrainedOptions,
})

const vextorStore = new StoreDataBase()
await vextorStore.addDocuments(embeddings, chunks)

console.log("Concluído!")
