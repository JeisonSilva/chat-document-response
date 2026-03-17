import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { readdirSync } from "fs"
import { Document } from "langchain";
import { join } from "path";

export class LeitorPdfLoader{
    private _pathFile: string

    constructor(){
        this._pathFile = "./4Domingo/"

        
    }

    async getLoader(): Promise<Document[]>{
        const files = readdirSync(this._pathFile)
            .filter(doc =>doc.endsWith(".pdf"))

        const documents = await Promise.all(
            files.map(file => {
                const localPath = join(this._pathFile, file)
                return new PDFLoader(localPath).load()
            })
        )

        return documents.flat()
    }
}