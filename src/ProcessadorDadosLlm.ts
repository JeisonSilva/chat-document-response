import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters"
import { LeitorPdfLoader } from "./LeitorPdfLoader.ts";
import { Document } from "langchain";

export class ProcessadorDadosLlm{
    _leitorPdfLoader: LeitorPdfLoader

    constructor(leitorPdfLoader: LeitorPdfLoader){
        this._leitorPdfLoader = leitorPdfLoader
    }

    public async processarDadosPdf() {
        const documents: Document[] = await this._leitorPdfLoader.getLoader()

        const splitter = new RecursiveCharacterTextSplitter({
            chunkSize: 1000,
            chunkOverlap:200
        })

        const chunks = await splitter.splitDocuments(documents)
        return chunks.map(doc => ({
            ...doc,
            metadata: { source: doc.metadata.source }
        }))
    }
}