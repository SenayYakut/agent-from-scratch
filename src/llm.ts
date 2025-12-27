import OpenAI from 'openai'

export const llm = new OpenAI()

export const runLLM = async ({ userMessage }: { userMessage: string }) => {
  const response = await llm.chat.completions.create({
    model: 'gpt-4o',
    messages: [{ role: 'user', content: userMessage }],
    temperature: 0.7,
  })
  return response.choices[0].message.content
}
