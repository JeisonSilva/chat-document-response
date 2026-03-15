import { ProcessadorDadosLlm } from "./ProcessadorDadosLlm.ts"

const processadorDadosLLM = new ProcessadorDadosLlm()
const result = await processadorDadosLLM.processarDadosPdf()

console.log(result)