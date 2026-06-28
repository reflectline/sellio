
import {ollamaInstance} from "@/features/ai-assistant/api/ ollama.instance.ts";
import {
  type AiDescription,
  aiDescriptionSchema,
  type AiPrice,
  aiPriceSchema,
} from '@/features/ai-assistant/model/ai.schema.ts'

export const aiApi = {

  async getPrice(prompt: string): Promise<AiPrice> {
    const response  = await ollamaInstance.post("/generate", {
      model: "llama3",
      prompt,
      stream: false,
      format: "json",
      options: {
        temperature: 0.2,
      },
    })
    const json = JSON.parse(response.data.response)
    return aiPriceSchema.parse(json)
  },


  async getDescription(prompt: string): Promise<AiDescription> {
    const response = await ollamaInstance.post("/generate", {
      model: "llama3",
      prompt,
      stream: false,
      format: "json",
      options: {
        temperature: 0.2,
      },
    })

    const json = JSON.parse(response.data.response)
    return aiDescriptionSchema.parse(json)
  },

}

