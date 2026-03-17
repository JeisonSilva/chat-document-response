import { RagConsulta } from "./RagConsulta.ts"

const pergunta = process.argv[2]

if (!pergunta) {
    console.error("Uso: npm run consultar \"sua pergunta aqui\"")
    process.exit(1)
}

const rag = await RagConsulta.create()

console.log(`\nPergunta: ${pergunta}\n`)
const resposta = await rag.consultar(pergunta)
console.log(`Resposta:\n${resposta}`)

await rag.close()
